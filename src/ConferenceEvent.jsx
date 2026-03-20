import React, { useState } from "react";
import "./ConferenceEvent.css";
import TotalCost from "./TotalCost";
import { useSelector, useDispatch } from "react-redux";
import { incrementQuantity, decrementQuantity } from "./venueSlice";
import { incrementAvQuantity, decrementAvQuantity } from "./avSlice";
import { toggleMealSelection } from "./mealsSlice";

const ConferenceEvent = () => {
  const [showItems, setShowItems] = useState(false);
  const [numberOfPeople, setNumberOfPeople] = useState(1);

  const venueItems = useSelector((state) => state.venue);
  const avItems    = useSelector((state) => state.av);
  
  // ✅ FIXED — access mealsList from meals slice correctly
  const mealsItems = useSelector((state) => state.meals.mealsList);

  const dispatch = useDispatch();

  // ✅ FIXED — added safe fallback to avoid crash if item not found
  const auditorium = venueItems.find(
    (item) => item.name === "Auditorium Hall (Capacity:200)"
  );
  const remainingAuditoriumQuantity = auditorium ? 3 - auditorium.quantity : 3;

  // ✅ FIXED — moved calculateTotalCost ABOVE where it is used
  const calculateTotalCost = (section) => {
    let totalCost = 0;
    if (section === "venue") {
      venueItems.forEach((item) => {
        totalCost += item.cost * item.quantity;
      });
    } else if (section === "av") {
      avItems.forEach((item) => {
        totalCost += item.cost * item.quantity;
      });
    } else if (section === "meals") {
      mealsItems.forEach((item) => {
        if (item.selected) {
          totalCost += item.cost * numberOfPeople;
        }
      });
    }
    return totalCost;
  };

  // ✅ FIXED — now calculateTotalCost is defined before these lines
  const venueTotalCost = calculateTotalCost("venue");
  const avTotalCost    = calculateTotalCost("av");
  const mealsTotalCost = calculateTotalCost("meals");

  const handleToggleItems = () => {
    setShowItems(!showItems);
  };

  const handleAddToCart = (index) => {
    if (
      venueItems[index].name === "Auditorium Hall (Capacity:200)" &&
      venueItems[index].quantity >= 3
    ) {
      return;
    }
    dispatch(incrementQuantity(index));
  };

  const handleRemoveFromCart = (index) => {
    if (venueItems[index].quantity > 0) {
      dispatch(decrementQuantity(index));
    }
  };

  const handleIncrementAvQuantity = (index) => {
    dispatch(incrementAvQuantity(index));
  };

  const handleDecrementAvQuantity = (index) => {
    dispatch(decrementAvQuantity(index));
  };

  // ✅ FIXED — simplified handleMealSelection (dispatch only needs index)
  const handleMealSelection = (index) => {
    dispatch(toggleMealSelection(index));
  };

  const getItemsFromTotalCost = () => {
    const items = [];
    venueItems.forEach((item) => {
      if (item.quantity > 0) {
        items.push({ ...item, type: "venue" });
      }
    });
    avItems.forEach((item) => {
      if (
        item.quantity > 0 &&
        !items.some((i) => i.name === item.name && i.type === "av")
      ) {
        items.push({ ...item, type: "av" });
      }
    });
    mealsItems.forEach((item) => {
      if (item.selected) {
        items.push({ ...item, type: "meals", numberOfPeople });
      }
    });
    return items;
  };

  const items = getItemsFromTotalCost();

  // ✅ FIXED — ItemsDisplay moved outside return, receives items as prop
  const ItemsDisplay = ({ items }) => {
    return (
      <div className="display_box1">
        {items.length === 0 && <p>No items selected</p>}
        <table className="table_item_data">
          <thead>
            <tr>
              <th>Name</th>
              <th>Unit Cost</th>
              <th>Quantity</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>${item.cost}</td>
                <td>
                  {/* ✅ FIXED — meals show numberOfPeople correctly */}
                  {item.type === "meals"
                    ? `For ${numberOfPeople} people`
                    : item.quantity}
                </td>
                <td>
                  {item.type === "meals"
                    ? `$${item.cost * numberOfPeople}`
                    : `$${item.cost * item.quantity}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const navigateToProducts = (idType) => {
    if (
      idType === "#venue" ||
      idType === "#addons" ||
      idType === "#meals"
    ) {
      // ✅ FIXED — == replaced with === (strict equality)
      if (showItems) {
        setShowItems(false);
      }
    }
  };

  const totalCosts = {
    venue: venueTotalCost,
    av:    avTotalCost,
    meals: mealsTotalCost,
  };

  return (
    <>
      {/* ✅ FIXED — navbar is not a valid HTML tag, use nav instead */}
      <nav className="navbar_event_conference">
        <div className="company_logo">Conference Expense Planner</div>
        <div className="left_navbar">
          <div className="nav_links">
            <a href="#venue"   onClick={() => navigateToProducts("#venue")}>Venue</a>
            <a href="#addons"  onClick={() => navigateToProducts("#addons")}>Add-ons</a>
            <a href="#meals"   onClick={() => navigateToProducts("#meals")}>Meals</a>
          </div>
          <button className="details_button" onClick={handleToggleItems}>
            {/* ✅ FIXED — toggle button label based on showItems */}
            {showItems ? "Hide Details" : "Show Details"}
          </button>
        </div>
      </nav>

      <div className="main_container">
        {!showItems ? (
          <div className="items-information">

            {/* Venue Section */}
            <div id="venue" className="venue_container container_main">
              <div className="text">
                <h1>Venue Room Selection</h1>
              </div>
              <div className="venue_selection">
                {venueItems.map((item, index) => (
                  <div className="venue_main" key={index}>
                    <div className="img">
                      <img src={item.img} alt={item.name} />
                    </div>
                    <div className="text">{item.name}</div>
                    <div>${item.cost}</div>
                    <div className="button_container">
                      {item.name === "Auditorium Hall (Capacity:200)" ? (
                        <>
                          <button
                            className={
                              item.quantity === 0
                                ? "btn-warning btn-disabled"
                                : "btn-minus btn-warning"
                            }
                            onClick={() => handleRemoveFromCart(index)}
                          >
                            &#8211;
                          </button>
                          <span className="selected_count">
                            {item.quantity > 0 ? item.quantity : "0"}
                          </span>
                          <button
                            className={
                              remainingAuditoriumQuantity === 0
                                ? "btn-success btn-disabled"
                                : "btn-success btn-plus"
                            }
                            onClick={() => handleAddToCart(index)}
                          >
                            &#43;
                          </button>
                        </>
                      ) : (
                        <div className="button_container">
                          <button
                            className={
                              item.quantity === 0
                                ? "btn-warning btn-disabled"
                                : "btn-warning btn-plus"
                            }
                            onClick={() => handleRemoveFromCart(index)}
                          >
                            &#8211;
                          </button>
                          <span className="selected_count">
                            {item.quantity > 0 ? item.quantity : "0"}
                          </span>
                          <button
                            className={
                              item.quantity === 10
                                ? "btn-success btn-disabled"
                                : "btn-success btn-plus"
                            }
                            onClick={() => handleAddToCart(index)}
                          >
                            &#43;
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {/* ✅ FIXED — removed duplicate total cost display */}
              <div className="total_cost">Total Cost: ${venueTotalCost}</div>
            </div>

            {/* Add-ons Section */}
            <div id="addons" className="venue_container container_main">
              <div className="text">
                <h1>Add-ons Selection</h1>
              </div>
              <div className="addons_selection">
                {avItems.map((item, index) => (
                  <div className="av_data venue_main" key={index}>
                    <div className="img">
                      <img src={item.img} alt={item.name} />
                    </div>
                    <div className="text">{item.name}</div>
                    <div>${item.cost}</div>
                    <div className="addons_btn">
                      <button
                        className="btn-warning"
                        onClick={() => handleDecrementAvQuantity(index)}
                      >
                        &ndash;
                      </button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button
                        className="btn-success"
                        onClick={() => handleIncrementAvQuantity(index)}
                      >
                        &#43;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              {/* ✅ FIXED — show correct avTotalCost */}
              <div className="total_cost">Total Cost: ${avTotalCost}</div>
            </div>

            {/* Meals Section */}
            <div id="meals" className="venue_container container_main">
              <div className="text">
                <h1>Meals Selection</h1>
              </div>
              <div className="input-container venue_selection">
                <label htmlFor="numberOfPeople">
                  <h3>Number of People:</h3>
                </label>
                <input
                  type="number"
                  className="input_box5"
                  id="numberOfPeople"
                  value={numberOfPeople}
                  onChange={(e) => {
                    const value = parseInt(e.target.value);
                    setNumberOfPeople(isNaN(value) || value < 1 ? 1 : value);
                  }}
                  min="1"
                />
              </div>
              <div className="meal_selection">
                {mealsItems.map((item, index) => (
                  <div className="meal_item" key={index} style={{ padding: 15 }}>
                    <div className="inner">
                      <input
                        type="checkbox"
                        id={`meal_${index}`}
                        checked={item.selected}
                        onChange={() => handleMealSelection(index)}
                      />
                      <label htmlFor={`meal_${index}`}>{item.name}</label>
                    </div>
                    <div className="meal_cost">${item.cost}</div>
                  </div>
                ))}
              </div>
              {/* ✅ FIXED — show mealsTotalCost instead of avTotalCost */}
              <div className="total_cost">Total Cost: ${mealsTotalCost}</div>
            </div>

          </div>
        ) : (
          <div className="total_amount_detail">
            <TotalCost
              totalCosts={totalCosts}
              handleClick={handleToggleItems}
              ItemsDisplay={() => <ItemsDisplay items={items} />}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default ConferenceEvent;
import React from 'react'; // ✅ FIXED — removed unused useState and useEffect imports

const TotalCost = ({ totalCosts, ItemsDisplay }) => {

  // ✅ FIXED — added fallback 0 to avoid NaN if any cost is undefined
  const total_amount = (
    (totalCosts.venue || 0) +
    (totalCosts.av || 0) +
    (totalCosts.meals || 0)
  ).toFixed(2); // ✅ ADDED — proper currency formatting

  return (
    <div className="pricing-app">
      <div className="display_box">
        <div className="header">
          {/* ✅ FIXED — removed <p> wrapping <h3> (invalid HTML) */}
          <h3>Total cost for the event</h3>
        </div>

        <div>
          {/* ✅ FIXED — toFixed(2) for proper price display */}
          <h2 id="pre_fee_cost_display" className="price">
            ${total_amount}
          </h2>

          {/* ✅ FIXED — check if ItemsDisplay exists before rendering */}
          <div className="render_items">
            {ItemsDisplay ? <ItemsDisplay /> : null}
          </div>
        </div>

        {/* ✅ ADDED — breakdown of costs */}
        <div className="cost-breakdown">
          <p>🏛️ Venue: <strong>${(totalCosts.venue || 0).toFixed(2)}</strong></p>
          <p>🎙️ AV: <strong>${(totalCosts.av || 0).toFixed(2)}</strong></p>
          <p>🍽️ Meals: <strong>${(totalCosts.meals || 0).toFixed(2)}</strong></p>
        </div>

      </div>
    </div>
  );
};

export default TotalCost;
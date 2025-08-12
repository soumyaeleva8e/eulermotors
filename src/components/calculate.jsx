export default function Calculate() {
    return(
        
  <section className="calculate_section">
    <div className="container">
      <div className="section_top_content fs-22">
        <h2 className="fs-40">Calculate your Loan EMI</h2>
      </div>
      <div className="flex calculate_row">
        <div className="calculator">
          <div className="input-group">
            <div className="input-group_content">
              <label>Loan Amount</label>
              <div className="slider-value" id="loanAmountValue">
                ₹ 4,43,000
              </div>
            </div>
            <div className="slider-container">
              <input
                type="range"
                id="loanAmount"
                min={100000}
                max={1000000}
                step={10000}
                defaultValue={443000}
              />
            </div>
          </div>
          <div className="input-group">
            <div className="input-group_content">
              <label>Rate of Interest (p.a)</label>
              <div className="slider-value" id="interestRateValue">
                4.3 %
              </div>
            </div>
            <div className="slider-container">
              <input
                type="range"
                id="interestRate"
                min={1}
                max={15}
                step="0.1"
                defaultValue="4.3"
              />
            </div>
          </div>
          <div className="input-group">
            <div className="input-group_content">
              <label>Loan Tenure</label>
              <div className="slider-value" id="loanTenureValue">
                4 Yr
              </div>
            </div>
            <div className="slider-container">
              <input
                type="range"
                id="loanTenure"
                min={1}
                max={30}
                step={1}
                defaultValue={4}
              />
            </div>
          </div>
          <p className="note">
            * The calculated EMI is indicative and may change based on lender
            terms and additional costs.
          </p>
        </div>
        <div className="result">
          <div className="amounts">
            <div className="flex result_row">
              <div className="result_content">
                <div className="result_principal">
                  <span className="princi_color" />
                  <p>
                    <span id="principalAmount">₹ 4,43,000*</span>Principal
                    Amount
                  </p>
                </div>
                <div className="result_principal total-interest">
                  <span className="princi_color" />
                  <p>
                    <span id="totalInterest">₹ 1,23,000*</span>Total Interest
                  </p>
                </div>
                <p>
                  <span id="totalAmount" className="fs-32">
                    ₹ 6,34,500*
                  </span>
                  Total Amount Payable
                </p>
              </div>
              <div className="result_piechart">
                <canvas id="pieChart" />
              </div>
            </div>
          </div>
          <div className="monthly-emi">
            <div className="monthly_box">Monthly EMI:</div>
            <div className="monthly_amount">
              ₹ <span id="monthlyEmi">35,333</span>*
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
    );
}
//S2416
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace program_3
{
    public partial class Form1 : Form
    {
        private string[] shippingCompanies = { "USPS", "DHL", "FedEx", "UPS" };
        private decimal[] discountRates = { 0.25M, 0.20M, 0.17M, 0.15M };
        private string[] businessNames = { "John’s Books", "Office Supplies", "J.B. Car Parts", "Gevalia Coffee", "Ceylon Tea", "My Footwear" };
        private decimal[] initialPrices = { 55000M, 87000M, 65000M, 90000M, 75000M, 54550M };
        private int[] contractYearsThresholds = { 0, 2, 4, 7, 10 };
        private decimal[] additionalDiscounts = { 0M, 5000M, 10000M, 15000M };
        public Form1()
        {
            InitializeComponent();
            providerComboBox.Items.AddRange(shippingCompanies);
            businessComboBox.Items.AddRange(businessNames);
        }

        private void calculateButton_Click(object sender, EventArgs e)
        {
            // add validation and calculation code here
            if (providerComboBox.SelectedIndex == -1)
            {
                MessageBox.Show("You Must Select a Provider");
                return;
            }
            if (businessComboBox.SelectedIndex == -1)
            {
                MessageBox.Show("You Must Select a Business");
                return;
            }
            if (!int.TryParse(contractLengthTextBox.Text, out int contractYears) || contractYears < 0 || contractYears > 10)
            {
                MessageBox.Show("You Must Provide Valid Contract Years [0,10]");
                return;
            }
            //Calculate Discounts and Final Price
            // Retrieve selected business initial price and provider discount rate
            int businessIndex = businessComboBox.SelectedIndex;
            int providerIndex = providerComboBox.SelectedIndex;
            decimal initialPrice = initialPrices[businessIndex];
            decimal companyDiscountRate = discountRates[providerIndex];
            decimal companyDiscount = initialPrice * companyDiscountRate;

            // Determine the length discount
            decimal lengthDiscount = 0M;
            for (int i = 0; i < contractYearsThresholds.Length; i++)
            {
                if (contractYears <= contractYearsThresholds[i])
                {
                    lengthDiscount = additionalDiscounts[i];
                    break;
                }
            }

            // Calculate the final price
            decimal finalPrice = initialPrice - companyDiscount - lengthDiscount;

            // Display the results
            initialPriceTextBox.Text = initialPrice.ToString("C");
            companyDiscountTextBox.Text = companyDiscount.ToString("C");
            lengthDiscountTextBox.Text = lengthDiscount.ToString("C");
            finalPriceTextBox.Text = finalPrice.ToString("C");
        }

    }
}

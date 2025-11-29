namespace program_3
{
    partial class Form1
    {
        /// <summary>
        /// Required designer variable.
        /// </summary>
        private System.ComponentModel.IContainer components = null;

        /// <summary>
        /// Clean up any resources being used.
        /// </summary>
        /// <param name="disposing">true if managed resources should be disposed; otherwise, false.</param>
        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Windows Form Designer generated code

        /// <summary>
        /// Required method for Designer support - do not modify
        /// the contents of this method with the code editor.
        /// </summary>
        private void InitializeComponent()
        {
            this.label1 = new System.Windows.Forms.Label();
            this.label2 = new System.Windows.Forms.Label();
            this.providerComboBox = new System.Windows.Forms.ComboBox();
            this.label3 = new System.Windows.Forms.Label();
            this.businessComboBox = new System.Windows.Forms.ComboBox();
            this.Contract_lenght = new System.Windows.Forms.Label();
            this.contractLengthTextBox = new System.Windows.Forms.TextBox();
            this.calculateButton = new System.Windows.Forms.Button();
            this.label5 = new System.Windows.Forms.Label();
            this.initialPriceTextBox = new System.Windows.Forms.TextBox();
            this.label6 = new System.Windows.Forms.Label();
            this.companyDiscountTextBox = new System.Windows.Forms.TextBox();
            this.label7 = new System.Windows.Forms.Label();
            this.lengthDiscountTextBox = new System.Windows.Forms.TextBox();
            this.label8 = new System.Windows.Forms.Label();
            this.finalPriceTextBox = new System.Windows.Forms.TextBox();
            this.SuspendLayout();
            // 
            // label1
            // 
            this.label1.AutoSize = true;
            this.label1.Location = new System.Drawing.Point(80, 13);
            this.label1.Name = "label1";
            this.label1.Size = new System.Drawing.Size(141, 13);
            this.label1.TabIndex = 0;
            this.label1.Text = "Shipping Contract Calculator";
            // 
            // label2
            // 
            this.label2.AutoSize = true;
            this.label2.Location = new System.Drawing.Point(50, 51);
            this.label2.Name = "label2";
            this.label2.Size = new System.Drawing.Size(46, 13);
            this.label2.TabIndex = 1;
            this.label2.Text = "Provider";
            // 
            // providerComboBox
            // 
            this.providerComboBox.FormattingEnabled = true;
            this.providerComboBox.Location = new System.Drawing.Point(167, 51);
            this.providerComboBox.Name = "providerComboBox";
            this.providerComboBox.Size = new System.Drawing.Size(121, 21);
            this.providerComboBox.TabIndex = 2;
            // 
            // label3
            // 
            this.label3.AutoSize = true;
            this.label3.Location = new System.Drawing.Point(47, 83);
            this.label3.Name = "label3";
            this.label3.Size = new System.Drawing.Size(49, 13);
            this.label3.TabIndex = 3;
            this.label3.Text = "Business";
            // 
            // businessComboBox
            // 
            this.businessComboBox.FormattingEnabled = true;
            this.businessComboBox.Location = new System.Drawing.Point(167, 83);
            this.businessComboBox.Name = "businessComboBox";
            this.businessComboBox.Size = new System.Drawing.Size(121, 21);
            this.businessComboBox.TabIndex = 4;
            // 
            // Contract_lenght
            // 
            this.Contract_lenght.AutoSize = true;
            this.Contract_lenght.Location = new System.Drawing.Point(16, 118);
            this.Contract_lenght.Name = "Contract_lenght";
            this.Contract_lenght.Size = new System.Drawing.Size(80, 13);
            this.Contract_lenght.TabIndex = 5;
            this.Contract_lenght.Text = "Contact Length";
            // 
            // contractLengthTextBox
            // 
            this.contractLengthTextBox.Location = new System.Drawing.Point(167, 115);
            this.contractLengthTextBox.Name = "contractLengthTextBox";
            this.contractLengthTextBox.Size = new System.Drawing.Size(100, 20);
            this.contractLengthTextBox.TabIndex = 6;
            // 
            // calculateButton
            // 
            this.calculateButton.Location = new System.Drawing.Point(167, 151);
            this.calculateButton.Name = "calculateButton";
            this.calculateButton.Size = new System.Drawing.Size(100, 24);
            this.calculateButton.TabIndex = 7;
            this.calculateButton.Text = "Calculate";
            this.calculateButton.UseVisualStyleBackColor = true;
            this.calculateButton.Click += new System.EventHandler(this.calculateButton_Click);
            // 
            // label5
            // 
            this.label5.AutoSize = true;
            this.label5.Location = new System.Drawing.Point(12, 225);
            this.label5.Name = "label5";
            this.label5.Size = new System.Drawing.Size(101, 13);
            this.label5.TabIndex = 10;
            this.label5.Text = "Initial Contract Price";
            // 
            // initialPriceTextBox
            // 
            this.initialPriceTextBox.Location = new System.Drawing.Point(167, 225);
            this.initialPriceTextBox.Name = "initialPriceTextBox";
            this.initialPriceTextBox.ReadOnly = true;
            this.initialPriceTextBox.Size = new System.Drawing.Size(100, 20);
            this.initialPriceTextBox.TabIndex = 11;
            // 
            // label6
            // 
            this.label6.AutoSize = true;
            this.label6.Location = new System.Drawing.Point(15, 260);
            this.label6.Name = "label6";
            this.label6.Size = new System.Drawing.Size(96, 13);
            this.label6.TabIndex = 12;
            this.label6.Text = "Company Discount";
            // 
            // companyDiscountTextBox
            // 
            this.companyDiscountTextBox.Location = new System.Drawing.Point(167, 260);
            this.companyDiscountTextBox.Name = "companyDiscountTextBox";
            this.companyDiscountTextBox.ReadOnly = true;
            this.companyDiscountTextBox.Size = new System.Drawing.Size(100, 20);
            this.companyDiscountTextBox.TabIndex = 13;
            // 
            // label7
            // 
            this.label7.AutoSize = true;
            this.label7.Location = new System.Drawing.Point(19, 297);
            this.label7.Name = "label7";
            this.label7.Size = new System.Drawing.Size(85, 13);
            this.label7.TabIndex = 14;
            this.label7.Text = "Length Discount";
            // 
            // lengthDiscountTextBox
            // 
            this.lengthDiscountTextBox.Location = new System.Drawing.Point(167, 297);
            this.lengthDiscountTextBox.Name = "lengthDiscountTextBox";
            this.lengthDiscountTextBox.ReadOnly = true;
            this.lengthDiscountTextBox.Size = new System.Drawing.Size(100, 20);
            this.lengthDiscountTextBox.TabIndex = 15;
            // 
            // label8
            // 
            this.label8.AutoSize = true;
            this.label8.Location = new System.Drawing.Point(22, 330);
            this.label8.Name = "label8";
            this.label8.Size = new System.Drawing.Size(56, 13);
            this.label8.TabIndex = 16;
            this.label8.Text = "Final Price";
            // 
            // finalPriceTextBox
            // 
            this.finalPriceTextBox.Location = new System.Drawing.Point(167, 330);
            this.finalPriceTextBox.Name = "finalPriceTextBox";
            this.finalPriceTextBox.ReadOnly = true;
            this.finalPriceTextBox.Size = new System.Drawing.Size(100, 20);
            this.finalPriceTextBox.TabIndex = 17;
            // 
            // Form1
            // 
            this.AutoScaleDimensions = new System.Drawing.SizeF(6F, 13F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.ClientSize = new System.Drawing.Size(800, 450);
            this.Controls.Add(this.finalPriceTextBox);
            this.Controls.Add(this.label8);
            this.Controls.Add(this.lengthDiscountTextBox);
            this.Controls.Add(this.label7);
            this.Controls.Add(this.companyDiscountTextBox);
            this.Controls.Add(this.label6);
            this.Controls.Add(this.initialPriceTextBox);
            this.Controls.Add(this.label5);
            this.Controls.Add(this.calculateButton);
            this.Controls.Add(this.contractLengthTextBox);
            this.Controls.Add(this.Contract_lenght);
            this.Controls.Add(this.businessComboBox);
            this.Controls.Add(this.label3);
            this.Controls.Add(this.providerComboBox);
            this.Controls.Add(this.label2);
            this.Controls.Add(this.label1);
            this.Name = "Form1";
            this.Text = "Form1";
            this.ResumeLayout(false);
            this.PerformLayout();

        }

        #endregion

        private System.Windows.Forms.Label label1;
        private System.Windows.Forms.Label label2;
        private System.Windows.Forms.ComboBox providerComboBox;
        private System.Windows.Forms.Label label3;
        private System.Windows.Forms.ComboBox businessComboBox;
        private System.Windows.Forms.Label Contract_lenght;
        private System.Windows.Forms.TextBox contractLengthTextBox;
        private System.Windows.Forms.Button calculateButton;
        private System.Windows.Forms.Label label5;
        private System.Windows.Forms.TextBox initialPriceTextBox;
        private System.Windows.Forms.Label label6;
        private System.Windows.Forms.TextBox companyDiscountTextBox;
        private System.Windows.Forms.Label label7;
        private System.Windows.Forms.TextBox lengthDiscountTextBox;
        private System.Windows.Forms.Label label8;
        private System.Windows.Forms.TextBox finalPriceTextBox;
    }
}


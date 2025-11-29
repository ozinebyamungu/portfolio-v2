//S2416
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace program_4
{
    internal class MenuItem
    {
        public string Name { get; set; }
        private double price;
        public double Price
        {
            get => price;
            set => price = value >= 1.0 ? value : 1.0;
        }
        private int calories;
        public int Calories
        {
            get => calories;
            set => calories = value >= 0 ? value : 0;
        }
        private double prepTime;
        public double PrepTime
        {
            get => prepTime;
            set => prepTime = value >= 1.0 ? value : 1.0;
        }
        public int TotalSales { get; set; }
        public bool Available { get; private set; }

        public MenuItem(string name, double price, int calories, double prepTime, bool available)
        {
            Name = name;
            Price = price;
            Calories = calories;
            PrepTime = prepTime;
            Available = available;
            TotalSales = 0; // Assuming TotalSales starts at 0 for each item
        }

        public void MakeAvailable() => Available = true;
        public void MakeUnavailable() => Available = false;
        public bool IsAvailable() => Available;

        public override string ToString()
        {
            return $"Name: {Name}\nPrice: {Price:C2}\nCalories: {Calories}\nPrep Time: {PrepTime}\nTotal Sales: {TotalSales}\nAvailable?: {Available}";
        }
    }
}


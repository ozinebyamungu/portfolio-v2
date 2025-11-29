//S2416
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace part_of_the_exam_3
{
    internal class Program
    {
        static void Main(string[] args)
        {
            int[] years = { 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023 };
            double[] inflationRates = { 0.70, 2.10, 2.10, 1.90, 2.30, 1.40, 7.00, 6.50, 3.40 };
            double[] changeInInflation = { 0.10, 1.40, 0.00, -0.20, 0.40, -0.90, 5.60, -0.50, -3.10 };

            Console.Write("Enter year: ");
            if (!int.TryParse(Console.ReadLine(), out int enteredYear))
            {
                Console.WriteLine("Invalid year.");
            }
            else
            {
                int index = Array.IndexOf(years, enteredYear);
                if (index != -1)
                {
                    Console.WriteLine($"In the year {enteredYear} the inflation rate was {inflationRates[index]:0.00}% with an annual change of {changeInInflation[index]:0.00}% from the previous year.");
                }
                else
                {
                    Console.WriteLine($"Sorry, no data for {enteredYear}.");
                }
            }

            Console.WriteLine("Press any key to continue . . .");
            Console.ReadKey();
        }
    }
}

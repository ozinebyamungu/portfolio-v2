//Grading ID: s2416
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace program_1
{
    internal class Program
    {
        static void Main(string[] args)
        {
            // difine cost variables
            const double CONSULTATION_FEE = 100.0;
            const double DENTIST_FEE = 50.0;
            const double STAFF_FEE = 25.0;
            const double MATERIAL_COST = 0.10;
            const double SENIOR_DISCOUNT = 0.10;

            //collect information
            Console.WriteLine("Enter client's name: ");
            string name = Console.ReadLine();

            Console.WriteLine("enter Type of Procedure: ");
            string procedure = Console.ReadLine();

            Console.WriteLine("Enter duration of Precedure in hours: ");
            double duration = double.Parse(Console.ReadLine());

            Console.WriteLine("Enter amount of Material needed in ounces: ");
           double MaterialNeeded = double.Parse(Console.ReadLine());

            Console.WriteLine("Enter number of additional staff needed: ");
            int additionstaff = int.Parse(Console.ReadLine());

            Console.WriteLine("is the client a sinior citizen? (0 for no, 1 for yes): ");
            int seniorCitizen = int.Parse(Console.ReadLine());

            // calculate total cost
            double totalCost = CONSULTATION_FEE + (duration * DENTIST_FEE) +
                (duration * additionstaff * STAFF_FEE) + (MaterialNeeded * MATERIAL_COST);
            
            //apply discount
            
            if ( seniorCitizen == 1)
            {
                totalCost -= totalCost * SENIOR_DISCOUNT;
            }
            // output the quote
            Console.WriteLine("\nPrice Quote: ");
            Console.WriteLine("Name:" + name);
            Console.WriteLine("Procedure Type: " + procedure);
            Console.WriteLine("duration: " + duration + "hours");
            Console.WriteLine("cost : $" + totalCost.ToString("0.00"));

            Console.WriteLine("press any key to continue.....");
            Console.ReadKey();

        







        }
    }
}

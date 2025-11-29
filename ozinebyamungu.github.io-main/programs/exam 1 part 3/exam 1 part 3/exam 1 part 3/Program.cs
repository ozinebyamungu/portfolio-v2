using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace exam_1_part_3
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Welcome to the Hotel California");
            Console.Write("How much money can you spend? ");

            string input = Console.ReadLine();
            if (double.TryParse(input, out double budget))
            {
                string roomType = GetRoomType(budget);
                if (roomType == "")
                {
                    Console.WriteLine("You cannot afford a room");
                }
                else
                {
                    Console.WriteLine($"You can afford the {roomType}.");
                }
            }
            else
            {
                Console.WriteLine("Invalid input. Please enter a valid number.");
            }

            Console.WriteLine("Press any key to continue . . .");
            Console.ReadKey();
        }

        static string GetRoomType(double budget)
        {
            if (budget >= 350)
                return "Penthouse Suite";
            else if (budget >= 300)
                return "Executive Suite";
            else if (budget >= 275)
                return "Suite";
            else if (budget >= 200)
                return "Deluxe Single";
            else if (budget >= 175)
                return "Standard Double";
            else if (budget >= 150)
                return "Standard Single";
            else
                return "";
        }
    }
}

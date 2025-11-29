//S2416
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace program_4
{
    internal class Program
    {
        static void Main(string[] args)
        {
            // Create an array of MenuItem objects
            MenuItem[] menuItems = {
            new MenuItem("Spaghetti Bolognese", 12.99, 850, 20, true),
            new MenuItem("Veggie Burger", 8.99, 500, 15, false),
            new MenuItem("Caesar Salad", 7.49, 300, 10, true),
            new MenuItem("Grilled Salmon", 15.99, 700, 25, true),
            new MenuItem("Tiramisu", 6.99, 450, 5, false)
        };

            // Print initial details of each menu item
            foreach (MenuItem item in menuItems)
            {
                Console.WriteLine(item);
                Console.WriteLine("--------------------------------");
            }

            // Modify properties and print the updated details
            menuItems[1].MakeAvailable();
            menuItems[3].Price = 13.99; // Changed price
            menuItems[4].MakeAvailable();

            Console.WriteLine("\nUpdated Menu\n");
            foreach (MenuItem item in menuItems)
            {
                Console.WriteLine(item);
                Console.WriteLine("--------------------------------");
            }
        }
    }
}

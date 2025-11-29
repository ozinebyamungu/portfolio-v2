--======================================================================================================================
--====================================================Bike Exercise=====================================================
--======================================================================================================================
/*
STUDENT NAME: Ozine Byamungu
STUDENT ID: 5509414
Which Questions did you answer? e.g. 1-5, 10, 12....
*/
i did from 1-12

/*
Note: your query should be based on the actual data. It is good to gain familiarity with table contents before starting to query. 
Query should use as few tables as possible if a JOIN is required. Sometimes a single table may contain all the attribute you need.
*/

/*
Grading: 
No Credit- If you provide no query, or ONLY the query without explanation, even if is fully correct.

Full Credit 1 - Provide your working/thinking process via comments
		Your intermediate steps/queries while building the query, 
		And the fully correct query for the query

Full Credit 2 - If you cannot arrive at a fully correct query, 
		Still, provide your working/thinking process via comments, which tables have you checked, which may contain data, which do not
		Your intermediate steps/queries while attemptiong to build the query, and at least 3+ relevant, trying queries 
		*they don't need to execute properly, but should be relevant, and demonstrate your thinking progression. Simple queries such as Select * from table do NOT count
*/


--====================================================Exercise Questions =====================================================
--==========================================& Expected output table columns ===================================================

--1. List the customers from California who bought red mountain bikes in September 2003. 
--Use order date as date bought. Multi-color bikes with red are considered red bikes.

We're looking for customers in California who bought red mountain bikes in September 2003.
 To do this, we first grab customers from California and join that with the sales data to find orders from September 1 to September 30, 2003.
 Then, we join with bike details to filter for mountain bikes that have "Red" in the color list. The final list is distinct so that we don’t get duplicates.
 USE BIKE;

SELECT DISTINCT
    c.CustomerID,
    c.LastName,
    c.FirstName,
    b.ModelType,
    b.ColorList,
    s.OrderDate,
    s.SaleState
FROM
    Customers c
    -- Join Sales to get order information
    JOIN Sales s ON c.CustomerID = s.CustomerID
    -- Join OrderDetails to get bike IDs
    JOIN OrderDetails od ON s.OrderID = od.OrderID
    -- Join Bikes to get bike details
    JOIN Bikes b ON od.BikeID = b.BikeID
WHERE
    c.State = 'California'                     -- Customers from California
    AND b.ModelType LIKE 'Mountain%'           -- Mountain bikes
    AND b.ColorList LIKE '%Red%'               -- Bikes with 'Red' in the color list
    AND s.OrderDate >= '2003-09-01'            -- Orders on or after September 1, 2003
    AND s.OrderDate < '2003-10-01';            -- Orders before October 1, 2003

--CustomerID	LastName	FirstName	ModelType	ColorList	OrderDate	SaleState
 
--2. List the employees who sold race bikes shipped to Wisconsin without the help of a retail store in 2001, 
--Without help of retail store means rders completed without the help of a retail store are walk-in or direct sales.

We need to find employees who sold race bikes to Wisconsin directly in 2001, without using a retail store. 
We start by getting employee info and join it with sales records filtered by state (Wisconsin) and year (2001). 
Then, we make sure the sales were direct by checking that the StoreID was either NULL or 0. Finally, we join bike details to only include race bikes.

USE BIKE;

SELECT DISTINCT
    e.EmployeeID,
    e.LastName,
    s.SaleState,
    b.ModelType,
    s.StoreID,
    s.OrderDate
FROM
    Employees e
    -- Join Sales to get sales information
    JOIN Sales s ON e.EmployeeID = s.EmployeeID
    -- Join OrderDetails to get bike IDs
    JOIN OrderDetails od ON s.OrderID = od.OrderID
    -- Join Bikes to get bike details
    JOIN Bikes b ON od.BikeID = b.BikeID
WHERE
    b.ModelType = 'Race'                       -- Race bikes
    AND s.SaleState = 'Wisconsin'              -- Shipped to Wisconsin
    AND (s.StoreID IS NULL OR s.StoreID = 0)   -- Without the help of a retail store
    AND YEAR(s.OrderDate) = 2001;              -- Orders from the year 2001


 
--3. List all of the (distinct) rear derailleurs installed on road bikes sold in Florida in 2002.

We’re trying to find out which rear derailleurs were installed on road bikes sold in Florida in 2002.
 We start by finding sales in Florida in 2002, and we join in the details for bikes sold that were "Road" type.
 Then, we join component data and filter for "Rear Derailleur" to get a list of the distinct components used.

USE BIKE;

SELECT DISTINCT
    c.ComponentID,
    c.ManufacturerName,
    c.ProductNumber
FROM
    -- Join Sales to get orders
    Sales s
    JOIN OrderDetails od ON s.OrderID = od.OrderID
    -- Join Bikes to get bike details
    JOIN Bikes b ON od.BikeID = b.BikeID
    -- Join BikeComponents to get components installed on bikes
    JOIN BikeComponents bc ON b.BikeID = bc.BikeID
    -- Join Components to get component details
    JOIN Components c ON bc.ComponentID = c.ComponentID
WHERE
    b.ModelType = 'Road'                       -- Road bikes
    AND s.SaleState = 'Florida'                -- Sold in Florida
    AND YEAR(s.OrderDate) = 2002               -- Orders from the year 2002
    AND c.Category = 'Rear Derailleur';        -- Rear derailleurs
 
--4. Who bought the largest (frame size) full suspension mountain bike sold in Georgia in 2004?

We want to know who bought the biggest full suspension mountain bike in Georgia in 2004.
 We start by pulling customer and sales data for Georgia in 2004.
 Then, we join with bike details to make sure we’re only looking at full suspension mountain bikes.
 We use a subquery to find the largest frame size, and then we filter the main query by that frame size to get the customer details.

USE BIKE;

SELECT
    c.CustomerID,
    c.LastName,
    c.FirstName,
    b.ModelType,
    s.SaleState,
    b.FrameSize,
    s.OrderDate
FROM
    Customers c
    -- Join Sales to get orders
    JOIN Sales s ON c.CustomerID = s.CustomerID
    -- Join OrderDetails to get bike IDs
    JOIN OrderDetails od ON s.OrderID = od.OrderID
    -- Join Bikes to get bike details
    JOIN Bikes b ON od.BikeID = b.BikeID
WHERE
    s.SaleState = 'Georgia'                                -- Sold in Georgia
    AND YEAR(s.OrderDate) = 2004                           -- Orders from the year 2004
    AND b.ModelType = 'Mountain Full Suspension'           -- Full suspension mountain bikes
    AND b.FrameSize = (
        -- Subquery to find the maximum frame size
        SELECT MAX(b2.FrameSize)
        FROM
            Sales s2
            JOIN OrderDetails od2 ON s2.OrderID = od2.OrderID
            JOIN Bikes b2 ON od2.BikeID = b2.BikeID
        WHERE
            s2.SaleState = 'Georgia'
            AND YEAR(s2.OrderDate) = 2004
            AND b2.ModelType = 'Mountain Full Suspension'
    );
--5. Which manufacturer gave us the largest discount on an order in 2003?

The goal is to find out which manufacturer gave the biggest discount on an order in 2003.
 We start by calculating the discount for each order (ListPrice - PurchasePrice) multiplied by the quantity.
 Then, we sum the total discounts by manufacturer for orders in 2003. We join that with the manufacturer details and pick the one with the largest discount.

USE BIKE;

SELECT TOP 1
    m.ManufacturerID,
    m.ManufacturerName
FROM
    -- Subquery to calculate total discount per manufacturer
    (
        SELECT
            po.ManufacturerID,
            SUM((pod.ListPrice - pod.PurchasePrice) * pod.Quantity) AS TotalDiscount
        FROM
            PurchaseOrders po
            JOIN PurchaseOrderDetails pod ON po.PurchaseOrderID = pod.PurchaseOrderID
        WHERE
            YEAR(po.OrderDate) = 2003                           -- Orders from the year 2003
        GROUP BY
            po.ManufacturerID
    ) AS Discounts
    -- Join Manufacturers to get manufacturer details
    JOIN Manufacturers m ON Discounts.ManufacturerID = m.ManufacturerID
ORDER BY
    Discounts.TotalDiscount DESC;  
 
--6. What is the most expensive road bike component we stock that has a quantity on hand greater than 200 units?

We’re trying to find the most expensive road bike component that has more than 200 units in stock.
 We query the Components table and filter for road bike components (Road = 1) with QuantityOnHand greater than 200. 
Then, we sort by price and pick the most expensive one.

USE BIKE;

SELECT TOP 1
    ComponentID,
    ManufacturerName,
    ProductNumber,
    Road,
    Category,
    ListPrice,
    QuantityOnHand
FROM
    Components
WHERE
    Road = 1                                -- Road bike components
    AND QuantityOnHand > 200                -- Quantity on hand greater than 200
ORDER BY
    ListPrice DESC;                         -- Most expensive component
--7. Which inventory item represents the most money sitting on the shelf—based on estimated cost?


We need to determine which inventory item has the highest value sitting on the shelf. 
We calculate the inventory value as EstimatedCost * QuantityOnHand for each component, and then sort by that value in descending order to find the highest one.

USE BIKE;

SELECT TOP 1
    ComponentID,
    ManufacturerName,
    ProductNumber,
    Category,
    Year,
    EstimatedCost * QuantityOnHand AS Value   -- Calculate inventory value
FROM
    Components
ORDER BY
    Value DESC; 
 
--8. What is the greatest number of components ever installed in one day by one employee?

 We’re trying to find the maximum number of components that a single employee installed in one day. 
We start by counting the number of components installed by each employee for each day.
 Then, we sort the counts in descending order and pick the highest one.

USE BIKE;

SELECT TOP 1
    bc.EmployeeID,
    e.LastName,
    bc.DateInstalled,
    COUNT(bc.ComponentID) AS CountOfComponentID
FROM
    BikeComponents bc
    -- Join Employees to get employee details
    JOIN Employees e ON bc.EmployeeID = e.EmployeeID
GROUP BY
    bc.EmployeeID,
    e.LastName,
    bc.DateInstalled
ORDER BY
    CountOfComponentID DESC;   
--9. What was the most popular letter style on race bikes in 2003?

We want to know the most popular letter style on race bikes sold in 2003. 
We start by filtering sales data to get orders from 2003 and only consider race bikes.
 Then, we group the data by LetterStyleID and count how often each style was used. Finally, we sort the counts and pick the most popular one.

USE BIKE;

SELECT TOP 1
    b.LetterStyleID,
    COUNT(b.SerialNumber) AS CountOfSerialNumber
FROM
    Sales s
    -- Join OrderDetails to get bike IDs
    JOIN OrderDetails od ON s.OrderID = od.OrderID
    -- Join Bikes to get bike details
    JOIN Bikes b ON od.BikeID = b.BikeID
WHERE
    b.ModelType = 'Race'                     -- Race bikes
    AND YEAR(s.OrderDate) = 2003             -- Orders from the year 2003
GROUP BY
    b.LetterStyleID
ORDER BY
    CountOfSerialNumber DESC;                -- Most popular letter style

 
--10. Which customer spent the most money with us and how many bicycles did that person buy in 2002?
--Use 2002 for both amount spent and number of bikes bought. Use OrderDate when determining year. Use SalePrice as amount spent.

We’re looking for the customer who spent the most money in 2002, along with how many bikes they bought.
 We grab sales and customer details for orders in 2002, and calculate the total money spent by summing up SalePrice.
 We also count the number of bikes bought. Finally, we sort by the amount spent and pick the customer who spent the most.

USE BIKE;

SELECT TOP 1
    s.CustomerID,
    c.LastName,
    c.FirstName,
    COUNT(DISTINCT b.BikeID) AS [Number of Bikes],   -- Number of unique bikes bought
    SUM(s.SalePrice) AS [Amount Spent]               -- Total amount spent
FROM
    Sales s
    -- Join Customers to get customer details
    JOIN Customers c ON s.CustomerID = c.CustomerID
    -- Join OrderDetails to get bike IDs
    JOIN OrderDetails od ON s.OrderID = od.OrderID
    -- Join Bikes to get bike details
    JOIN Bikes b ON od.BikeID = b.BikeID
WHERE
    YEAR(s.OrderDate) = 2002                         -- Orders from the year 2002
GROUP BY
    s.CustomerID,
    c.LastName,
    c.FirstName
ORDER BY
    [Amount Spent] DESC;                             -- Customer who spent the most
--11. Have the sales of mountain bikes (full suspension or hard tail) increased or decreased from 2000 to 2004 (by count not by value)?
--We are looking for any bike with a model type that starts with the word Mountain.

We need to see if mountain bike sales increased or decreased from 2000 to 2004. 
We pull sales records and join them with bike details, filtering for bikes that are either full suspension or hardtail mountain bikes.
 Then, we group by year and count the sales to see the trend.

USE BIKE;

SELECT
    YEAR(s.OrderDate) AS SaleYear,
    COUNT(b.SerialNumber) AS CountOfSerialNumber
FROM
    Sales s
    -- Join OrderDetails to get bike IDs
    JOIN OrderDetails od ON s.OrderID = od.OrderID
    -- Join Bikes to get bike details
    JOIN Bikes b ON od.BikeID = b.BikeID
WHERE
    b.ModelType LIKE 'Mountain%'                -- Mountain bikes (full suspension or hard tail)
    AND YEAR(s.OrderDate) BETWEEN 2000 AND 2004 -- Years 2000 to 2004
GROUP BY
    YEAR(s.OrderDate)
ORDER BY
    SaleYear;
 
--12. Which component did the company spend the most money on in 2003?
--The amount spent on a component is the sum of purchase price * quantity. Note the same component may have been purchased multiple times in a time period.

We’re trying to find out which component the company spent the most money on in 2003.
 We look at the purchase order details and multiply PurchasePrice by Quantity to get the total cost for each component. 
We then group by component and sum these costs. Finally, we sort to find out which component had the highest total spending.

USE BIKE;

SELECT TOP 1
    pod.ComponentID,
    c.ManufacturerName,
    c.ProductNumber,
    c.Category,
    SUM(pod.PurchasePrice * pod.Quantity) AS Value   -- Total amount spent on the component
FROM
    PurchaseOrders po
    -- Join PurchaseOrderDetails to get component IDs and purchase details
    JOIN PurchaseOrderDetails pod ON po.PurchaseOrderID = pod.PurchaseOrderID
    -- Join Components to get component details
    JOIN Components c ON pod.ComponentID = c.ComponentID
WHERE
    YEAR(po.OrderDate) = 2003                         -- Orders from the year 2003
GROUP BY
    pod.ComponentID,
    c.ManufacturerName,
    c.ProductNumber,
    c.Category
ORDER BY
    Value DESC;                                       -- Component with the highest spending

 

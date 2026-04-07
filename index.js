/**
 * @typedef Item
 * @property {number} id - this item's ID
 * @property {string} name - name of this item
 * @property {number} price - price of this item
 * @property {string} category - the food group this item belongs to
 * @property {number} quantity - number of this item in inventory
 */

/**
 * @type {Item[]}
 * You can use this example array to test your functions.
 */
const INVENTORY = [
  { id: 1, name: "apple", price: 1.75, category: "fruit", quantity: 100 },
  { id: 3, name: "banana", price: 0.25, category: "fruit", quantity: 137 },
  { id: 5, name: "orange", price: 1.0, category: "fruit", quantity: 10 },
  { id: 91, name: "broccoli", price: 3.0, category: "vegetable", quantity: 67 },
  { id: 47, name: "carrots", price: 2.25, category: "vegetable", quantity: 94 },
  { id: 82, name: "milk", price: 5.75, category: "dairy", quantity: 90 },
  { id: 6, name: "cheddar", price: 4.0, category: "dairy", quantity: 63 },
  { id: 101, name: "sourdough", price: 5.5, category: "grains", quantity: 81 },
];


//Function 1
/**
 * @param {Item[]} items
 * @returns {number[]} ids of given items
 */
function getIds(items) {
// map goes through the array and the properties within the array. I am returning each items ID
  return items.map((item) => item.id)

}

// function 2


/**
 * @param {Item[]} items
 * @returns {string[]} categories of given items
 */
function getCategories(items) {
// map goes through the array and the properties within the array. I am returning each items category
  return items.map((item) => item.category)
}


// function 3

/**
 * Vendors often use SKUs (Stock Keeping Units) to manage their inventory.
 * SKU formats are not standardized, so for this exercise, we will use the format
 * "[id]#[name]#[name length]"
 *
 * For example, the SKU of `{id: 91, name: "broccoli"}` would be "91#broccoli#8"
 * use map
 * @param {Item[]} items
 * @returns {string[]} SKUs of given items
 */
function getSkus(items) {
// I didn't have the syntax right at first with the #
    return items.map((item) => item.id +'#'+item.name +'#'+item.name.length)
}


//function 4

/** use filter
 * @param {Item[]} items
 * @returns {Item[]} all items in the "fruit" category
 */
function getFruits(items) {
/* I am so excited right now because it makes sense. I am filtering all items by category equal fruit
*/
    return items.filter((item) => item.category === "fruit")

}

// function 5

/** filter
 * @param {Item[]} items
 * @param {string} category
 * @returns {Item[]} all items in the given category
 */
function getItemsByCategory(items, category) {
    return items.filter((item) => item.category === category)

}

//function 6

/** use a filter here
 * An item is considered "cheap" if its price is $2.50 or less.
 * @param {Item[]} items
 * @returns {Item[]} all cheap items
 */
function getCheapItems(items) {
// I needed to have it has a number and not a string when comapring the price
    return items.filter((item) => item.price <= 2.50)
}

//function 7

/** reduce
 * @param {Item[]} items
 * @returns {number} the total quantity of all items given
 */
function countItems(items) {
 return items.reduce((total, item) => total + item.quantity, 0)
}


//function 8


/**
 * @param {Item[]} items
 * @returns {number} the cost of purchasing every single item
 */
/* total to hold the amoutn - go through each item, its qty, multiply price and add to total
*/
function getTotalCost(items) {
 return items.reduce((total, item) => total += item.quantity * item.price, 0 )
}



//function 9

/** this one can be done in one line with reduce
 * @param {Item[]} items
 * @returns {Item} the item with the highest price
 */
function getMostExpensiveItem(items) {
/* variable to get most expensive go through the items, and their price the ? returns true or false and puts it back into most expensive and holds it until it finds the next highest price.
*/
return items.reduce((mostExpensive, item) => item.price > mostExpensive.price ? item : mostExpensive)
}


//console log testing

console.log(getMostExpensiveItem(INVENTORY))
export const colors = [
   "White",
   "Black",
    "Red",
    "Marun",
    "Beige",
    "Pink",
    "Green",
    "Yellow",
]

export const filters = [
    {
        id:'color',
        name:'Color',
        options:[
            { value: 'white', label: 'White' },
            { value: 'black', label: 'Black' },
            { value: 'Red', label: 'Red' },
            { value: 'Marun', label: 'Marun' },
            { value: 'Beige', label: 'Beige' },
            { value: 'Pink', label: 'Pink' },
            { value: 'Green', label: 'Green' },
            { value: 'Yellow', label: 'Yellow' },

        ]
    },
    {
        id:'size',
        name:'Size',
        options:[
            { value: 'S', label: 'S' },
            { value: 'M', label: 'M' },
            { value: 'L', label: 'L' },
        ]
    },
]

export const singleFilter =[
    {
        id:'Price Range',
        name:'Price Range',
        options:[
            { value: '159-399', label: '₹159 to ₹399' },
            { value: '399-999', label: '₹399 to ₹999' },
            { value: '999-1999', label: '₹999 to ₹1999' },
            { value: '1999-2999', label: '₹1999 to ₹2999' },
            { value: '2999', label: '₹2999 and above' },
        ]
    },
    {
        id:'Discount Range',
        name:'Discount Range',
        options:[
            { value: '0', label: '0% And Above'},
            { value: '10%', label: '10% And Above'},
            { value: '20%', label: '20% And Above'},
            { value: '30%', label: '30% And Above'},
            { value: '40%', label: '40% And Above'},
            { value: '50%', label: '50% And Above'},
            { value: '60%', label: '60% And Above'},
            { value: '70%', label: '70% And Above'},
            { value: '80%', label: '80% And Above'},
        ]
    },
    {
        id:'stock',
        name:'Stock',
        options:[
            { value: 'in_stock', label: 'In Stock'},
            { value: 'out_of_stock', label: 'Out of Stock'},
        ]
    }
]

export const sortOptions = [
  { name: 'Price: High to Low', query: 'price_low' },
  { name: 'Price: Low to High', query: 'price_high'},
];
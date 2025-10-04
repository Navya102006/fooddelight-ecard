import React from 'react'
import './Pages.css'

const menuItems=[
{ id:1,name:'Margherita Pizza',price:'$12.99',category:'Pizza',img:'https://source.unsplash.com/800x600/?margherita-pizza&sig=1'},
{ id:2,name:'Pepperoni Pizza',price:'$13.99',category:'Pizza',img:'https://source.unsplash.com/800x600/?pepperoni-pizza&sig=2'},
{ id:3,name:'BBQ Chicken Pizza',price:'$14.49',category:'Pizza',img:'https://source.unsplash.com/800x600/?bbq-pizza&sig=3'},
{ id:4,name:'Veggie Pizza',price:'$11.99',category:'Pizza',img:'https://source.unsplash.com/800x600/?vegetarian-pizza&sig=4'},

{ id:5,name:'Classic Burger',price:'$10.99',category:'Burgers',img:'https://source.unsplash.com/800x600/?classic-burger&sig=5'},
{ id:6,name:'Cheese Burger',price:'$11.49',category:'Burgers',img:'https://source.unsplash.com/800x600/?cheeseburger&sig=6'},
{ id:7,name:'Chicken Burger',price:'$12.29',category:'Burgers',img:'https://source.unsplash.com/800x600/?chicken-burger&sig=7'},
{ id:8,name:'Veggie Burger',price:'$10.49',category:'Burgers',img:'https://source.unsplash.com/800x600/?veggie-burger&sig=8'},

{ id:9,name:'Spaghetti Carbonara',price:'$13.49',category:'Pasta',img:'https://source.unsplash.com/800x600/?carbonara&sig=9'},
{ id:10,name:'Fettuccine Alfredo',price:'$13.99',category:'Pasta',img:'https://source.unsplash.com/800x600/?fettuccine-alfredo&sig=10'},
{ id:11,name:'Penne Arrabiata',price:'$12.49',category:'Pasta',img:'https://source.unsplash.com/800x600/?penne-pasta&sig=11'},
{ id:12,name:'Lasagna',price:'$14.99',category:'Pasta',img:'https://source.unsplash.com/800x600/?lasagna&sig=12'},

{ id:13,name:'Caesar Salad',price:'$9.99',category:'Salads',img:'https://source.unsplash.com/800x600/?caesar-salad&sig=13'},
{ id:14,name:'Greek Salad',price:'$10.49',category:'Salads',img:'https://source.unsplash.com/800x600/?greek-salad&sig=14'},
{ id:15,name:'Garden Salad',price:'$8.99',category:'Salads',img:'https://source.unsplash.com/800x600/?garden-salad&sig=15'},

{ id:16,name:'Chocolate Cake',price:'$6.99',category:'Desserts',img:'https://source.unsplash.com/800x600/?chocolate-cake&sig=16'},
{ id:17,name:'Ice Cream Sundae',price:'$4.99',category:'Desserts',img:'https://source.unsplash.com/800x600/?ice-cream-sundae&sig=17'},
{ id:18,name:'Tiramisu',price:'$6.49',category:'Desserts',img:'https://source.unsplash.com/800x600/?tiramisu&sig=18'},

{ id:19,name:'French Fries',price:'$5.99',category:'Sides',img:'https://source.unsplash.com/800x600/?french-fries&sig=19'},
{ id:20,name:'Onion Rings',price:'$5.49',category:'Sides',img:'https://source.unsplash.com/800x600/?onion-rings&sig=20'},
{ id:21,name:'Chicken Wings',price:'$8.99',category:'Sides',img:'https://source.unsplash.com/800x600/?chicken-wings&sig=21'},

{ id:22,name:'Fresh Lemonade',price:'$3.99',category:'Drinks',img:'https://source.unsplash.com/800x600/?lemonade&sig=22'},
{ id:23,name:'Iced Coffee',price:'$3.49',category:'Drinks',img:'https://source.unsplash.com/800x600/?iced-coffee&sig=23'},
{ id:24,name:'Cola',price:'$1.99',category:'Drinks',img:'https://source.unsplash.com/800x600/?cola&sig=24'}
]

const categories=['All',...Array.from(new Set(menuItems.map(item=>item.category)))]

export default function Menu()
{
  const[selectedCategory,setSelectedCategory]=React.useState('All')
  const[search,setSearch]=React.useState('')
  const filteredItems=menuItems.filter(item=>item.name.toLowerCase().includes(search.toLowerCase())&&(selectedCategory==='All'||item.category===selectedCategory))
  return(
    <div className='page'>
      <h2>Our Menu</h2>

      <div className='menu-top'>
        <div className='categories'>
          {categories.map((cat,i)=>
            <button key={i} className={selectedCategory===cat?'cat active':'cat'} onClick={()=>
            {
              setSelectedCategory(cat)
              setSearch('')
            }}>
              {cat}
            </button>
          )}
        </div>

        <input className='search' placeholder='Search menu...' value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>

      <div className='grid'>
        {filteredItems.map(item=>
          <div className='card' key={item.id}>
            <img src={item.img} alt={item.name}/>
            <h3>{item.name}</h3>
            <p className='price'>{item.price}</p>
            <p className='category'>{item.category}</p>
          </div>
        )}
        {filteredItems.length===0&&
          <p>No items found.</p>
        }
      </div>
    </div>
  )
}

import React from 'react'
import "./App.scss"


const App = () => {
  return (
    <div className='container'>
      <header>
        <div className="circle"></div>
        <p className='logoName'>
          Shop
          <span className='halfOfTheName'>ifty</span>
        </p>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Products</a></li>
          <li><a href="#">News</a></li>
          <li><a href="#">contacts</a></li>
        </ul>
        <button className='signUpBtn'>Sign Up</button>
      </header>
      <div className="bottomWrapper">

        <div className="left">
          <div className="textBox">
            <h1 className='headerName'>Online <span>Shop</span></h1>
            <p className='loremText'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ex quod similique earum quos laborum ratione, perferendis magni dolorem veniam accusamus dolores tempore, sequi explicabo voluptatem voluptate expedita repellendus. Vitae voluptatum natus et qui adipisci. Nihil harum itaque hic ducimus dolore, aspernatur voluptate temporibus similique ab veniam neque corporis aperiam earum. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maxime dignissimos dolorum dolores cumque distinctio, perferendis at. Consequuntur voluptatibus aliquid laudantium, nam neque optio laborum qui omnis maxime numquam recusandae excepturi.lorem Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum, eaque. Ratione illo, consequatur aperiam accusantium eveniet, voluptatibus adipisci necessitatibus consequuntur minima repellat dolores eligendi suscipit. Maiores possimus reiciendis ad id.</p>
          </div>
          <div className="buttonBox">
            <button className='leftBtnLeft'>Read more</button>
            <button className='rightBtnRight'>Shop Now</button>
          </div>
        </div>
        <div className="right">
          <img src="/2207658.webp" alt="" />
          <div className="circle2"></div>
        </div>
      </div>
    </div>
  )
}

export default App
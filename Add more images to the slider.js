
<!DOCTYPE html>
<html>
  <head>
  <title>Add more images to the slider</title>
    <style>
      <body{
        background-color:#b4d9c0;
      }
    header{
      background :#fff;
      /* Darker header for contrast*/
      color:black;
      padding:15 px 25px;
      box-shadow:0 2px 5px rgba(0,0,0, 0.1);
    }
    section{
    color:green;
    margin-top:10px;
    font-size:20px;
    }
    
    .logo{
      font-size:24 px;
      font-weight:bold;
    }
    .nav-link{
      list-style:none;
      display:flex;
      justify-content:space-between;
      align-items:center;
      padding:0;
    }
    .nav-link a {
      color=#fff
      text-decoration:none;
      padding:10px 15px;
      transition:bachground-color 0.5s;
    }
    .dropdown-content{
      display:none;
      position:absolute;
      background-color:#f9f9f9;
      min-width:200px;
      box-shadow:0 8px 16px rgba(0,0,0, 0.3);
      z-index:1;
    }
    
    .dropdown-content a {
      color:#333;
      padding:12px 16px;
      text-decoration:none;
      display:block;
      transition:background-color 0.3s;
    }
    
    .dropdown:hover .dropdown-content{
      display:block;
    }
     
   .nav-links li{
     position: relative;
     /*Ensure dropdowns are positioned correctly*/
   }  
   .nav-link li:hover>a{
     background-color:#495857;
     /* Change background on hover */
   }

   .hero-section{
    background:url ('https://img.freepik.com/free-vector/gradient-blur-pink-blue-abstract-background_53876-117324.jpg?semt=ais_incoming&w=740&q=80;');
     color:black;
    text-align:center;
    padding:100px 20px;
   }
   .hero-section h1{
    font-size:48px;
    margin:0;
   }
   .hero-section p{
    font-size:30px;
    margin:20px 0;
   }
   .btn{
    background-color:#007bff;
    color:white;
    padding:15px 25px;
    text-decoration:none;
    border-radius:6px;
    transition:background-color 0.5s;
   }
   .offer-section{
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding:50px;
    background-color:#9bc1eb;
    border-radius:10px;
    box-shadow:0 4px 10px rgba (0, 0, 0, 0.1);
    margin:20px;
   }
   .offer-content{
    flex:1;
    padding:20px;
   }
   .offer-content h2{
    font-size:30px;
    margin:0 0 10px 0;
   }
   .offer-content p{
    font-size:20px;
    margin:10 0 20px 0;
   }
   .offer-image{
    flex:1;
   }
   offer-image img{
    width:100%;
    height:auto;
    border-radius:10px;
   }

    </style>
  </head>
  <body>
      <header>
        <nav>
          <div class="logo">Shop Logo</div>
          <ul class="nav-links">
          <li><a href=index.html>Home</a></li>
          <li class="dropdown">
            <a href="products.html">Shop by Category</a>
            <div class="dropdown-content">
              <a href="#">Electonics</a>
                <a href="#">Fashion</a>
                  <a href="#">Home & Garden</a>
               <a href="#">Beauty & Health</a> 
                 <a href="sports.html">Sports</a>
                   <a href="#">Toys</a>
                     <a href="#">Books</a>
            </div>
          </li>
          
           <li><a href=index.html>Cart</a></li>
          <li class="dropdown">
            <a href="#">Your Account</a>
            <div class="dropdown-content">
              <a href="#">sign In</a>
                <a href="#">Your Orders</a>
                  <a href="#">Your Wishlist</a>
               <a href="#">Account Settings</a> 
                 
  
            </div>
          </li>
          <li><a href=about.html>About Us</a></li>
          <li><a href=contact.html>Contact Us</a></li>
        </nav>
      </header>
      <section class="offer-section">
        <div class="offer-content">
<h2>Limited Time Offer!</h2>
<p>Get up to 50% off on select items.</p>
<div class="offer-image">
<img src="https://www.shutterstock.com/image-vector/50-off-sale-coupon-percent-260nw-2583976091.jpg"alt="Special offer">
</div>
        </div>
      </section>
      <section class="hero-section" style="background-color:white;">

<h1>Welcome to Our Shop!</h1>

<p>Find the best products at the best prices.</p>

<a href="products.html" class="btn">Shop Now</a>

</section>

<section class="featured-projects">
  <div class="product-list"></div>
<div class="product-item"></div>
<img src="https://assets.gadgetandgear.com/upload/media/iphone-17-pro-max-cosmic-orange565.jpeg" alt="Product 1">
<h3>Product 1</h3>
<p>$1,234.85</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://assets.gadgetandgear.com/upload/media/iphone-17-pro-max-cosmic-orange565.jpeg" alt="Product 2">
<h3>Product 2</h3>
<p>$1,234.85</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://assets.gadgetandgear.com/upload/media/iphone-17-pro-max-cosmic-orange565.jpeg" alt="Product 3">
<h3>Product 3</h3>
<p>$1,234.85</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://assets.gadgetandgear.com/upload/media/iphone-17-pro-max-cosmic-orange565.jpeg" alt="Product 4">
<h3>Product 4</h3>
<p>$1,234.85</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://assets.gadgetandgear.com/upload/media/iphone-17-pro-max-cosmic-orange565.jpeg" alt="Product 5">
<h3>Product 5</h3>
<p>$1,234.85</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://assets.gadgetandgear.com/upload/media/iphone-17-pro-max-cosmic-orange565.jpeg" alt="Product 6">
<h3>Product 6</h3>
<p>$1,234.85</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://assets.gadgetandgear.com/upload/media/iphone-17-pro-max-cosmic-orange565.jpeg" alt="Product 7">
<h3>Product 7</h3>
<p>$1,234.85</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://assets.gadgetandgear.com/upload/media/iphone-17-pro-max-cosmic-orange565.jpeg" alt="Product 8">
<h3>Product 8</h3>
<p>$1,234.85</p>
<button>Add to card</button>
</div>

<div class="product-item"></div>
<img src="https://i.ebayimg.com/images/g/CzkAAeSw1pFpPCpF/s-l1200.jpg" alt="Product 9">
<h3>Product 9</h3>
<p>$2,000.00</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://i.ebayimg.com/images/g/CzkAAeSw1pFpPCpF/s-l1200.jpg" alt="Product 10">
<h3>Product 10</h3>
<p>$2,000.00</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://i.ebayimg.com/images/g/CzkAAeSw1pFpPCpF/s-l1200.jpg" alt="Product 11">
<h3>Product 11</h3>
<p>$2,000.00</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://i.ebayimg.com/images/g/CzkAAeSw1pFpPCpF/s-l1200.jpg" alt="Product 12">
<h3>Product 12</h3>
<p>$2,000.00</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://i.ebayimg.com/images/g/CzkAAeSw1pFpPCpF/s-l1200.jpg" alt="Product 13">
<h3>Product 13</h3>
<p>$2,000.00</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://i.ebayimg.com/images/g/CzkAAeSw1pFpPCpF/s-l1200.jpg" alt="Product 14">
<h3>Product 14</h3>
<p>$2,000.00</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://i.ebayimg.com/images/g/CzkAAeSw1pFpPCpF/s-l1200.jpg" alt="Product 15">
<h3>Product 15</h3>
<p>$2,000.00</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://i.ebayimg.com/images/g/CzkAAeSw1pFpPCpF/s-l1200.jpg" alt="Product 16">
<h3>Product 16</h3>
<p>$2,000.00</p>
<button>Add to card</button>
</div>
<div class="product-item"></div>
<img src="https://i.ebayimg.com/images/g/CzkAAeSw1pFpPCpF/s-l1200.jpg" alt="Product 17">
<h3>Product 17</h3>
<p>$2,000.00</p>
<button>Add to card</button>
</div>
</section>
  </body>
</html>
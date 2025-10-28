learn:
    1. FLEXBOX
    2. ANIMATIONS

1 -- use raf__ to create function

2 -- A div can take as many classes as you need. Use space to separate one from another.

3 -- 1rem = 16px

4 -- if a css property is common for most of your pages in this project write the css for that one in index.css file(if you deletec it create it!)

5 -- use section tags (The HTML <section> tag is a semantic element that divides a web page into sections.)

6 -- className - vh-container - you used it to denote viewport height for div elements in index.css

7 -- add images and change icons (react-icons)

8 -- try this green shade -- #9fef00


code snippets: 
Flexbox styling:


<div class="container">
    <h1>What (do) the tea leaves say</h1>
    <div class="gallery">
        <div class="image-container">
            <img src="tea1.jpg" alt="Wonders of tea">
        </div>
        <div class="image-container">
            <img src="tea2.jpg" alt="Learn its rich history">
        </div>
        <div class="image-container">
            <img src="tea3.jpg" alt="Shop">
        </div>
    </div>
    <div class="button-container">
        <button>Wonders of tea</button>
        <button>Learn its rich history</button>
        <button>Shop</button>
    </div>
</div>


body {
    background-color: black;
    color: green;
    font-family: 'Arial', sans-serif;
    text-align: center;
}

.container {
    width: 80%;
    margin: auto;
    padding: 20px;
    border: 2px solid yellow;
    box-shadow: 0 0 15px yellow;
}

h1 {
    color: green;
    font-size: 24px;
    text-transform: uppercase;
    padding: 10px;
    border: 2px solid yellow;
    display: inline-block;
}

.gallery {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-top: 20px;
}

.image-container {
    border: 2px solid yellow;
    padding: 10px;
    background-color: black;
    box-shadow: 0 0 10px yellow;
}

.image-container img {
    width: 100%;
    height: auto;
    border-radius: 5px;
}

.button-container {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-top: 20px;
}

button {
    background-color: black;
    color: green;
    border: 2px solid yellow;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 16px;
    transition: 0.3s ease-in-out;
}

button:hover {
    background-color: yellow;
    color: black;
}

class HeaderComponent extends HTMLElement {
    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });
    }
    connectedCallback() {
        const style = document.createElement('style')
        style.textContent = `
 
        header{
            height: 100px ;
            background: #2ca83e;
            background: radial-gradient(circle, rgba(44, 168, 62, 1) 0%, rgba(252, 170, 70, 1) 100%);
            color: white;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7) ;
            box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
            text-align: center;
            margin: 0px;
            padding: 10px 0;
            font-size: 18px;
        }

        h1{
            margin: 20px;
            }

        .link{
            margin: 0 15px;
            color: white;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7) ;
            text-decoration: none;
            }

        .link:hover {
            color: black;
            font-size: 17px;
            }
        
            `;

        this.shadow.appendChild(style);

        this.shadow.innerHTML += `
        <header>
        <h1> BookShelf Component </h1>
        <nav>
            <a href= './#home' class='link'> Home  </a>
            <a href= './#about' class='link'>   About Us  </a>
            <a href= './#contact' class='link'>  Contact Us </a>
        </nav>
        </header>`;
    }
}

customElements.define('custom-header', HeaderComponent)

class RouterComponent extends HTMLElement {

    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {

        this.updateRoute();

        window.addEventListener('hashchange', () => this.updateRoute());

    }

    updateRoute() {
        const route = window.location.hash.slice(1) || 'home';

        if (route === 'home') {
            this.shadow.innerHTML = `<custom-home></custom-home>`;
        } else if (route === 'about') {
            this.shadow.innerHTML = `<custom-about></custom-about>`;
        } else if (route === 'contact') {
            this.shadow.innerHTML = `<custom-contact></custom-contact>`;
        } else {
            this.shadow.innerHTML = `<p>Page not found</p>`;
        }
    }

}



customElements.define('router-component', RouterComponent);
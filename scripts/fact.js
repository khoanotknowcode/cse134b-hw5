class FactPanel extends HTMLElement {
    static observedAttributes = ['compact'];

    constructor() {
        super();
        this.currentIndex = 0;
        this.facts = [
            "The first computer bug was a real moth, found in a Harvard Mark II relay in 1947.",
            "Ada Lovelace wrote what is considered the first computer program in the 1840s, for Babbage's Analytical Engine.",
            "The first 1 GB hard drive, released by IBM in 1980, weighed over 500 pounds.",
            "The first domain name ever registered was symbolics.com, in 1985.",
            "Binary search takes at most about 20 steps to find an item among 1,000,000 sorted entries.",
            "The term \"bit\" is short for \"binary digit\" and was popularized by Claude Shannon in 1948.",
            "The Apollo 11 guidance computer had about 4 KB of RAM and ran at roughly 0.043 MHz.",
            "The first computer mouse was made of wood and invented by Douglas Engelbart in 1964.",
            "JavaScript was created by Brendan Eich in just 10 days in 1995.",
            "Unix time counts seconds since January 1, 1970, and 32-bit versions will overflow on January 19, 2038."
        ];
    }

    getRandomIndex() {
        let index;

        do {
            index = Math.floor(Math.random() * this.facts.length);
        } while (index === this.currentIndex);
        
        return index;
    }

    render() {
        const detail = this.facts[this.currentIndex];
        const words = detail.split(' ');
        this.content.textContent = 
            this.hasAttribute('compact') && words.length > 10 
            ? words.splice(0,10).join(' ') + '...' : detail;
        this.status.textContent = `Fact ${this.currentIndex + 1} of ${this.facts.length}`;
        this.status.hidden = this.hasAttribute('compact');
    }

    connectedCallback() {
        const header = document.createElement('h1');
        header.textContent = 'Computer Science Facts';

        this.content = document.createElement('p');
        this.status = document.createElement('p');
        this.status.setAttribute('role', 'status');
        this.currentIndex = this.getRandomIndex();
        this.render();

        const button = document.createElement('button');
        button.textContent = 'Get Fact';
        button.addEventListener('click', () => {
            this.currentIndex = this.getRandomIndex();
            this.render();
        });

        const factPanel = document.querySelector('#fact');
        factPanel.appendChild(header);
        factPanel.appendChild(this.content);
        factPanel.appendChild(this.status);
        factPanel.appendChild(button);
    }

    attributeChangedCallback(attr) {
        if (attr === 'compact' && this.content) {
            this.render()
        }
    }
}

customElements.define('fact-panel', FactPanel)
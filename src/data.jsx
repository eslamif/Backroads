import tourImg_1 from './assets/images/tour-1.jpeg'
import tourImg_2 from './assets/images/tour-2.jpeg'
import tourImg_3 from './assets/images/tour-3.jpeg'

export const pageLinks = [
    { id: 1, href: '#home', text: 'home' },
    { id: 2, href: '#about', text: 'about' },
    { id: 3, href: '#services', text: 'services' },
    { id: 4, href: '#tours', text: 'tours' }
];

export const socialLinks = [
    { id: 1, href: '', icon: 'fab fa-facebook' },
    { id: 2, href: '', icon: 'fab fa-twitter' },
    { id: 3, href: '', icon: 'fab fa-squarespace' }
];

export const services = [
    { id: 1, icon: 'fas fa-wallet fa-fw', title: 'saving money', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit Asperiores, officia.' },
    { id: 2, icon: 'fas fa-tree fa-fw', title: 'endless hiking', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit Asperiores, officia.' },
    { id: 3, icon: 'fas fa-socks fa-fw', title: 'amazing comfort', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit Asperiores, officia.' }
]

export const tours = [
    {
        id: 1,
        image: tourImg_1,
        date: 'august 26th, 2020', 
        title: 'Tibet Adventure', 
        info: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.', 
        location: 'china', 
        duraton: '6 days', 
        cost: 'from $2100'
    },
       {
        id: 2,
        image: tourImg_2,
        date: 'august 26th, 2020', 
        title: 'best of java', 
        info: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.', 
        location: 'china', 
        duraton: '6 days', 
        cost: 'from $2100'
    },
       {
        id: 3,
        image: tourImg_3,
        date: 'august 26th, 2020', 
        title: 'explore hong kong', 
        info: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.', 
        location: 'china', 
        duraton: '6 days', 
        cost: 'from $2100'
    },
]
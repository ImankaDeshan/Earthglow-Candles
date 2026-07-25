import {
    FiHome,
    FiBox,
    FiGrid,
    FiDroplet,
    FiCircle,
    FiPackage,
    FiShoppingCart,
    FiMail,
    FiGift,
    FiLayout,
    FiUsers,
    FiBarChart2,
    FiSettings,
} from 'react-icons/fi'

// Single source of truth for the sidebar navigation AND the router config.
// Each top-level entry is either a direct link (has `path`) or a group with
// `children`. Adding a new admin page = adding one entry here, then wiring
// its `path` up in App.jsx's <Routes>.
const menuConfig = [
    {
        key: 'dashboard',
        label: 'Dashboard',
        icon: FiHome,
        path: '/admin',
    },
    {
        key: 'catalog',
        label: 'Catalog',
        icon: FiBox,
        children: [
            { key: 'products', label: 'Products', path: '/admin/catalog/products' },
            { key: 'categories', label: 'Categories', path: '/admin/catalog/categories' },
            { key: 'fragrances', label: 'Fragrances', path: '/admin/catalog/fragrances' },
            { key: 'colors', label: 'Product Colors', path: '/admin/catalog/colors' },
        ],
    },
    {
        key: 'inventory',
        label: 'Inventory',
        icon: FiPackage,
        children: [
            { key: 'stock', label: 'Stock Management', path: '/admin/inventory/stock' },
        ],
    },
    {
        key: 'orders',
        label: 'Orders',
        icon: FiShoppingCart,
        children: [
            { key: 'order-management', label: 'Order Management', path: '/admin/orders' },
        ],
    },
    {
        key: 'customer-service',
        label: 'Customer Service',
        icon: FiMail,
        children: [
            { key: 'inquiries', label: 'Inquiry Management', path: '/admin/customer-service/inquiries' },
        ],
    },
    {
        key: 'marketing',
        label: 'Marketing',
        icon: FiGift,
        children: [
            { key: 'offers', label: 'Offers Management', path: '/admin/marketing/offers' },
            { key: 'homepage-content', label: 'Homepage Content', path: '/admin/marketing/homepage-content' },
        ],
    },
    {
        key: 'customers',
        label: 'Customers',
        icon: FiUsers,
        children: [
            { key: 'members', label: 'Member Details', path: '/admin/customers/members' },
        ],
    },
    {
        key: 'analytics',
        label: 'Analytics',
        icon: FiBarChart2,
        path: '/admin/analytics',
    },
    {
        key: 'settings',
        label: 'Settings',
        icon: FiSettings,
        path: '/admin/settings',
    },
]

// Icon-only exports some pages reference directly (e.g. category/fragrance
// cards on the Dashboard).
export const icons = {
    FiGrid,
    FiDroplet,
    FiCircle,
    FiLayout,
}

export default menuConfig
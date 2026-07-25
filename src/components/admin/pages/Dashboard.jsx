import {
    FiBox,
    FiGrid,
    FiDroplet,
    FiShoppingCart,
    FiDollarSign,
    FiClock,
    FiCheckCircle,
    FiUsers,
    FiAlertTriangle,
    FiXCircle,
} from 'react-icons/fi'
import PageHeader from '../../components/Pageheader.jsx'
import DashboardCard from '../../components/Dashboardcard.jsx'
import Panel from '../../components/Panel.jsx'
import DataTable from '../../components/Datatable.jsx'
import StatusBadge from '../../components/Statusbadge.jsx'
import LineChart from '../../components/Linechart.jsx'
import BarChart from '../../components/Barchart.jsx'
import RankedList from '../../components/Rankedlist.jsx'
import { formatLKR } from '../../Utility/Formatcurrency.js'
import './Dashboard.css'

// ---------------------------------------------------------------------
// Placeholder data. Every value below is where a real Firestore-backed
// number/list would come in — see the comments next to each section for
// which service function (to be built alongside its page) will replace it.
// ---------------------------------------------------------------------

const STATS = [
    { key: 'products', label: 'Total Products', value: '128', icon: FiBox, tone: 'accent', trend: { direction: 'up', text: '+6 this month' } },
    { key: 'categories', label: 'Categories', value: '9', icon: FiGrid, tone: 'info' },
    { key: 'fragrances', label: 'Fragrances', value: '8', icon: FiDroplet, tone: 'info' },
    { key: 'orders', label: 'Orders', value: '342', icon: FiShoppingCart, tone: 'accent', trend: { direction: 'up', text: '+18 this week' } },
    { key: 'revenue', label: 'Revenue', value: formatLKR(1284500), icon: FiDollarSign, tone: 'success', trend: { direction: 'up', text: '+12.4%' } },
    { key: 'pending', label: 'Pending Orders', value: '14', icon: FiClock, tone: 'warning' },
    { key: 'completed', label: 'Completed Orders', value: '298', icon: FiCheckCircle, tone: 'success' },
    { key: 'members', label: 'Members', value: '612', icon: FiUsers, tone: 'info', trend: { direction: 'up', text: '+24 this month' } },
    { key: 'low-stock', label: 'Low Stock', value: '5', icon: FiAlertTriangle, tone: 'warning' },
    { key: 'out-of-stock', label: 'Out of Stock', value: '2', icon: FiXCircle, tone: 'danger' },
]

// TODO: replace with orderService.getRecentOrders()
const RECENT_ORDERS = [
    { id: 'EG-1042', customer: 'Sanduni Perera', products: 'Amber Woods x2', total: 8400, payment: 'Paid', status: 'Pending', date: '23 Jul 2026' },
    { id: 'EG-1041', customer: 'Kasun Fernando', products: 'Midnight Bloom x1', total: 4800, payment: 'Paid', status: 'Confirmed', date: '22 Jul 2026' },
    { id: 'EG-1040', customer: 'Nadeesha Silva', products: 'Vanilla Hearth x3', total: 13500, payment: 'Pending', status: 'Processing', date: '22 Jul 2026' },
    { id: 'EG-1039', customer: 'Tharindu Jayasuriya', products: 'Citrus Grove x1', total: 3900, payment: 'Paid', status: 'Delivered', date: '21 Jul 2026' },
    { id: 'EG-1038', customer: 'Ishara Gunawardena', products: 'Rose Clay x2', total: 8700, payment: 'Refunded', status: 'Cancelled', date: '20 Jul 2026' },
]

// TODO: replace with inquiryService.getRecentInquiries()
const RECENT_INQUIRIES = [
    { id: 1, name: 'Dilani Wickrama', subject: 'Wholesale pricing question', date: '23 Jul 2026', status: 'New' },
    { id: 2, name: 'Ruwan Abeysekera', subject: 'Order #EG-1035 delayed?', date: '22 Jul 2026', status: 'In Progress' },
    { id: 3, name: 'Chamari Rathnayake', subject: 'Custom gift box request', date: '21 Jul 2026', status: 'Replied' },
    { id: 4, name: 'Nuwan Peiris', subject: 'Return / exchange query', date: '19 Jul 2026', status: 'Closed' },
]

// TODO: replace with orderService.getSalesTrend('weekly')
const SALES_TREND = [
    { label: 'Mon', value: 32000 },
    { label: 'Tue', value: 41000 },
    { label: 'Wed', value: 38500 },
    { label: 'Thu', value: 52000 },
    { label: 'Fri', value: 61500 },
    { label: 'Sat', value: 74000 },
    { label: 'Sun', value: 68000 },
]

// TODO: replace with orderService.getMonthlyRevenue()
const MONTHLY_REVENUE = [
    { label: 'Feb', value: 620000 },
    { label: 'Mar', value: 710000 },
    { label: 'Apr', value: 680000 },
    { label: 'May', value: 845000 },
    { label: 'Jun', value: 920000 },
    { label: 'Jul', value: 1284500 },
]

// TODO: replace with productService.getBestSellers()
const POPULAR_PRODUCTS = [
    { id: 'amber-woods', label: 'Amber Woods', sublabel: 'Bestseller · Sandalwood family', value: 86 },
    { id: 'vanilla-hearth', label: 'Vanilla Hearth', sublabel: 'Gourmand family', value: 72 },
    { id: 'midnight-bloom', label: 'Midnight Bloom', sublabel: 'Floral family', value: 61 },
    { id: 'citrus-grove', label: 'Citrus Grove', sublabel: 'Fresh family', value: 47 },
]

// TODO: replace with orderService.getTopFragrances()
const TOP_FRAGRANCES = [
    { id: 'sandalwood', label: 'Sandalwood', sublabel: '134 candles ordered', value: 134 },
    { id: 'vanilla', label: 'Vanilla', sublabel: '112 candles ordered', value: 112 },
    { id: 'jasmine', label: 'Jasmine', sublabel: '94 candles ordered', value: 94 },
    { id: 'lavender', label: 'Lavender', sublabel: '81 candles ordered', value: 81 },
]

const ORDER_COLUMNS = [
    { key: 'id', label: 'Order ID' },
    { key: 'customer', label: 'Customer' },
    { key: 'products', label: 'Products' },
    { key: 'total', label: 'Total', align: 'right' },
    { key: 'status', label: 'Status' },
    { key: 'date', label: 'Date' },
]

const INQUIRY_COLUMNS = [
    { key: 'name', label: 'Customer Name' },
    { key: 'subject', label: 'Subject' },
    { key: 'date', label: 'Date' },
    { key: 'status', label: 'Status' },
]

function Dashboard() {
    return (
        <div className="dashboard-page">
            <PageHeader
                title="Dashboard"
                subtitle="Welcome back — here's what's happening with Earthglow today."
            />

            <div className="dashboard-page__stats">
                {STATS.map((stat, index) => (
                    <DashboardCard key={stat.key} {...stat} index={index} />
                ))}
            </div>

            <div className="dashboard-page__grid">
                <div className="dashboard-page__col dashboard-page__col--main">
                    <Panel title="Sales Overview (This Week)">
                        <LineChart data={SALES_TREND} height={220} />
                    </Panel>

                    <Panel title="Recent Orders">
                        <DataTable
                            columns={ORDER_COLUMNS}
                            data={RECENT_ORDERS}
                            emptyTitle="No orders yet"
                            renderCell={(row, col) => {
                                if (col.key === 'total') return formatLKR(row.total)
                                if (col.key === 'status') return <StatusBadge status={row.status} />
                                return undefined
                            }}
                        />
                    </Panel>

                    <Panel title="Recent Customer Inquiries">
                        <DataTable
                            columns={INQUIRY_COLUMNS}
                            data={RECENT_INQUIRIES}
                            emptyTitle="No inquiries yet"
                            renderCell={(row, col) => {
                                if (col.key === 'status') return <StatusBadge status={row.status} />
                                return undefined
                            }}
                        />
                    </Panel>
                </div>

                <div className="dashboard-page__col dashboard-page__col--side">
                    <Panel title="Monthly Revenue">
                        <BarChart data={MONTHLY_REVENUE} height={200} valueFormatter={(v) => `${Math.round(v / 1000)}k`} />
                    </Panel>

                    <Panel title="Popular Products">
                        <RankedList items={POPULAR_PRODUCTS} valueFormatter={(v) => `${v} sold`} />
                    </Panel>

                    <Panel title="Most Ordered Fragrances">
                        <RankedList items={TOP_FRAGRANCES} valueFormatter={(v) => `${v}`} />
                    </Panel>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
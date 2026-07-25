export function getBreadcrumb(pathname) {
    const crumbs = [{ label: 'Admin', path: '/admin' }]
    if (pathname === '/admin' || pathname === '/admin/') return crumbs

    const parts = pathname.split('/').filter(Boolean)
    // parts[0] is 'admin'
    let currentPath = '/admin'
    for (let i = 1; i < parts.length; i++) {
        const part = parts[i]
        currentPath += `/${part}`
        const label = part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, ' ')
        crumbs.push({ label, path: currentPath })
    }
    return crumbs
}

import { BreadCrumb } from 'primereact/breadcrumb';
import { useState } from 'react';

export default function CustomBreadcrumb() {
    const [items] = useState([
        { label: "Home", url: "/" },
        { label: "Reports", url: "/reports" },
        { label: "Transaction", url: "/reports/transaction" },
    ]);
    const home = { icon: "pi pi-home", url: "/" };

    return (
        <div className="my-breadcrumb">
            <BreadCrumb model={items} home={home} />
        </div>
    );
}

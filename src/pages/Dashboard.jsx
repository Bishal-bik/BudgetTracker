import AdminLayout from "../layouts/AdminLayout";
// import ThemeToggle from "../components/ThemeToggle";
import Button from "../components/Button";

const Dashboard = () => {
    return(
        <AdminLayout>
            <p>This is a Dashboard</p>
         <div className="flex ">
            <Button text="Click Me"type="success"/>
            <Button text="Save" type="warning"/>
            <Button text="Submit" type="danger"/>
            
         </div>
        </AdminLayout>

    )
}

export default Dashboard;
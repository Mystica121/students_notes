import { Route, Routes } from "react-router-dom"
import Students from "./pages/Students"

const App = () => {
    return (
        <div>
            {/* routes */}
            <Routes>
                <Route path='/' element={<Students />} />
            </Routes>
        </div>

    )
}

export default App
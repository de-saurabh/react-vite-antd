import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
// import './index.css'
import AntForm from "./components/Form.tsx";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AntForm/>
    </StrictMode>,
)

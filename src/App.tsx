import './App.css'
import { BrowserRouter } from 'react-router-dom'
import Default from './Default/Default'
import PreferencesProvider from './preferences/PreferencesProvider'

export default function App() {

    return (
        <BrowserRouter>
            <PreferencesProvider>
                <div className='App'>
                    <Default />
                </div>
            </PreferencesProvider>
        </BrowserRouter>
    )
}

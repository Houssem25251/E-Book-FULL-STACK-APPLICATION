import './Header.css';
import {useEffect,useState} from 'react';
import {useLocation,useNavigate} from 'react-router';
import {scroller} from 'react-scroll';
import {ThemeToggle} from '../ThemeToggle.jsx';

function currentUser(){
    return localStorage.getItem('token') ? localStorage.getItem('username') : null;
}

export function Header({setShowModal,setType,Search,setSearch}){
    const l=useLocation();
    const n=useNavigate();
    const [user,setUser]=useState(currentUser);

    // keep the header in sync with login/logout (fired from anywhere in the app)
    useEffect(()=>{
        const sync=()=>setUser(currentUser());
        window.addEventListener('authchange',sync);
        window.addEventListener('storage',sync);
        return ()=>{ window.removeEventListener('authchange',sync); window.removeEventListener('storage',sync); };
    },[]);

    function logout(){
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        window.dispatchEvent(new Event('authchange'));
        n('/');
    }
    function Click(PagePart){
        const mobile=window.innerWidth<=414;
        const offset=mobile?-140:-50;
        if(l.pathname==="/"){
            scroller.scrollTo(PagePart,{
                smooth: true,
                duration: 400,
                offset: offset
            })

        }
        else{
            n("/",{state: PagePart});
            scroller.scrollTo(PagePart,{
                smooth: true,
                duration: 400,
                offset: offset
            });

        }
    }
    
    return (
        <div className="Header-Wrapper">
            <div className="Header-Top">
                <input type="text" placeholder="Search books, authors" className="Header-Search" value={Search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") n("/filteredbooks"); }} />
                <button onClick={() => n("/filteredbooks")} className="Search-Btn">Search</button>
                <ThemeToggle />
            </div>
            <div className="Header">
                <div className="Header-Part" onClick={() => Click("Home")}>Home</div>
                <div className="Header-Part" onClick={() => Click("Categories")}>Categories</div>
                <div className="Header-Part" onClick={() => Click("Library")}>Library</div>
                <div className="Header-Part" onClick={() => Click("Favorites")}>Favorites</div>
                <div className="Header-Part" onClick={() => Click("About")}>About</div>
                {user ? (
                    <div className="Header-Profile">
                        <span className="Header-Avatar">{user.charAt(0).toUpperCase()}</span>
                        <span className="Header-Username">{user}</span>
                        <button className="Header-Logout" onClick={logout}>Log out</button>
                    </div>
                ) : (
                    <button className="Header-SignUp" onClick={()=> setShowModal && setShowModal(true)}>Sign up</button>
                )}
            </div>
        </div>
)
    
    
}
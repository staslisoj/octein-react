import menu_logo from "../img/icons/apex-white-nav-logo.svg"

function Nav() {
    return (
        <nav class="nav-menu">
            <a href="" class="logo"><img src={menu_logo} alt=""/></a>
            <div class="nav-items">
                <a href="#" class="nav-item">Инфо</a>
                <a href="#" class="nav-item">Способности</a>
                <a href="#" class="nav-item">Издание</a>
            </div>
        </nav>
    );

}

export default Nav
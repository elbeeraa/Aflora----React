function MenuLateral({ onAbrirVentana }) {
    return (
        <div className="menu-lateral">
            <nav className="botones-laterales">
                {/* La función del onClick tiene que ser con () => para que sólo lo ejecute cuando se haga click si lo pones asi funcion() se ejecuta cuando se crea el boton */}
                <button type="button" className="boton" id="botonAbrirPerfil" onClick={() => onAbrirVentana('perfil')}>
                    <img src="/assets/imgs/iconos/perfil.png" alt="icono de perfil"/>
                    <p>Perfil</p>
                </button>

                <button type="button" id="botonAbrirTienda" className="boton" onClick={() => onAbrirVentana('tienda')}>
                    <img src="/assets/imgs/iconos/tienda.png" alt="icono de tienda"/>
                    <p>Tienda</p>
                </button>

                <button type="button" className="boton" id="botonAbrirInventario" onClick={() => onAbrirVentana('inventario')}>
                    <img src="/assets/imgs/iconos/inventario.png" alt="icono de inventario"/>
                    <p>Inventario</p>
                </button>

                <button type="button" className="boton" id="botonAbrirAjustes" onClick={() => onAbrirVentana('ajustes')}>
                    <img src="/assets/imgs/iconos/ajustes.png" alt="icono de ajustes"/>
                    <p>Ajustes</p>
                </button>
            </nav>
        </div>
    )
}

export default MenuLateral
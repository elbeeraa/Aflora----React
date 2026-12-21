function MenuLateral() {
    return (
        <div className="menu-lateral">
            <nav className="botones-laterales">
                <button type="button" className="boton" id="botonAbrirPerfil">
                    <img src="/assets/imgs/iconos/perfil.png" alt="icono de perfil"/>
                    <p>Perfil</p>
                </button>

                <button type="button" id="botonAbrirTienda" className="boton">
                    <img src="/assets/imgs/iconos/tienda.png" alt="icono de tienda"/>
                    <p>Tienda</p>
                </button>

                <button type="button" className="boton" id="botonAbrirInventario">
                    <img src="/assets/imgs/iconos/inventario.png" alt="icono de inventario"/>
                    <p>Inventario</p>
                </button>

                <button type="button" className="boton" id="botonAbrirAjustes">
                    <img src="/assets/imgs/iconos/ajustes.png" alt="icono de ajustes"/>
                    <p>Ajustes</p>
                </button>
            </nav>
        </div>
    )
}

export default MenuLateral
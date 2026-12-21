function BarraSuperior() {
    return (
        <header className="barra-superior">
            <div className="contenedor-barra-izq">
                <img className="nav-foto-perfil" src="/assets/imgs/perfil/perfil1.png" alt="foto de perfil"/>

                <div className="nav-contenedor-perfil">
                    <p>Elvira</p>

                    <div className="contenedor-exp">
                        <p>Nivel 5</p>

                        <div className="barra-exp">
                            <div className="total-exp"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="contenedor-barra-der">

                <div className="dinero-perfil">
                    <img src="/assets/imgs/iconos/moneda.png" alt="Icono de moneda"/>
                    <p>500</p>
                </div>

                <button className="boton-logout" type="button"></button>

            </div>
        </header>
    )
}

export default BarraSuperior
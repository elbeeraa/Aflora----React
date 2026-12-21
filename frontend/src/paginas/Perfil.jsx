function Perfil({onVolver}) {
    return (
        <div className="contenedor-perfil">

            <div className="nombre-perfil">
                <p>Perfil</p>
            </div>

            <button className="boton-volver boton" onClick={onVolver}>Volver</button>

            <div className="contenedor-informacion-perfil">
                <img src="/assets/imgs/perfil/perfil1.png" alt=""/>
                <div>
                    <p>Elvira</p>
                    <p>Nivel 5</p>
                    <p>Experiencia 12/1000</p>
                </div>
            </div>

            <div className="contenedor-estadisticas-perfil">
                    <div className="estadisticas-perfil">
                        <img src="/assets/imgs/iconos/plantar.png" alt=""/>
                        <p>Plantas cultivadas</p>
                        <p>24</p>
                    </div>
                    <div className="estadisticas-perfil">
                        <img src="/assets/imgs/iconos/plantar.png" alt=""/>
                        <p>Cosechas obtenidas</p>
                        <p>18</p>
                    </div>
                    <div className="estadisticas-perfil">
                        <img src="/assets/imgs/iconos/moneda.png" alt=""/>
                        <p>Monedas ganadas</p>
                        <p>700</p>
                    </div>
            </div>
        </div>
    )
}


export default Perfil

function Tienda({ onVolver }) {
    return (
        <div className="contenedor-tienda">

            <div className="nombre-tienda">
                <p>Tienda</p>
            </div>

            <button className="boton-volver boton" onClick={onVolver}>Volver</button>

            <div className="dinero-tienda">
                <img src="/assets/imgs/iconos/moneda.png" alt=""/>
                <p>500</p>
            </div>

            <div className="contenedor-productos">

                <div className="producto">
                    <p>Fresa</p>
                    <img src="/assets/imgs/semillas/semillasFresa.png" alt="semillas de fresa"/>

                    <div className="dinero-producto">
                        <img src="/assets/imgs/iconos/moneda.png" alt="Icono de moneda"/>
                        <p>120</p>
                    </div>
                </div>

                <div className="producto">
                    <p>Tulipan</p>
                    <img src="/assets/imgs/semillas/semillasTuli.png" alt="semillas de tulipan"/>

                    <div className="dinero-producto">
                        <img src="/assets/imgs/iconos/moneda.png" alt=""/>
                        <p>120</p>
                    </div>
                </div>

                <div className="producto">
                    <p>Girasol</p>
                    <img src="/assets/imgs/semillas/semillasGirasol.png" alt="semillas de girasol"/>

                    <div className="dinero-producto">
                        <img src="/assets/imgs/iconos/moneda.png" alt=""/>
                        <p>120</p>
                    </div>
                </div>

                <div className="producto">
                    <p>Lavanda</p>
                    <img src="/assets/imgs/semillas/semillasLavanda.png" alt="semillas de lavanda"/>

                    <div className="dinero-producto">
                        <img src="/assets/imgs/iconos/moneda.png" alt=""/>
                        <p>120</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Tienda
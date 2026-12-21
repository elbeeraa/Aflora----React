function Inventario({onVolver}) {
    return (
        <div className="contenedor-inventario">

            <div className="nombre-inventario">
                <p>Inventario</p>
            </div>

            <button className="boton-volver boton" onClick={onVolver}>Volver</button>

            <div className="productos-inventario">

                <div className="producto">
                    <p>Fresa</p>
                    <img src="/assets/imgs/semillas/semillasFresa.png" alt="semillas de fresa"/>
                    <p>x3</p>
                </div>

                <div className="producto">
                    <p>Tulipan</p>
                    <img src="/assets/imgs/semillas/semillasTuli.png" alt="semillas de tulipan"/>
                    <p>x2</p>
                </div>

                <div className="producto">
                    <p>Girasol</p>
                    <img src="/assets/imgs/semillas/semillasGirasol.png" alt="semillas de girasol"/>
                    <p>x1</p>
                </div>

                <div className="producto">
                    <p>Lavanda</p>
                    <img src="/assets/imgs/semillas/semillasLavanda.png" alt="semillas de lavanda"/>
                    <p>x5</p>
                </div>
            </div>
        </div>
    )
}

export default Inventario

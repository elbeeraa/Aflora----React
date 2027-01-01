import BotonesInferiores from "../componentes/BotonesInferiores"
function Parcelas() {
    return (
        <main className="escenario">
            <div className="parcelas">

                <div className="parcela">
                    <img className="planta" src="/assets/imgs/plantas/tulipan.png" alt="tulipan"/>
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="planta" src="/assets/imgs/plantas/mediano.png" alt=""/>
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="planta" src="/assets/imgs/plantas/peque.png" alt=""/>
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="planta" src="/assets/imgs/plantas/fresas.png" alt=""/>
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="planta" src="/assets/imgs/plantas/girasol.png" alt=""/>
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="planta" src="/assets/imgs/plantas/zanahoria.png" alt=""/>
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="planta" src="/assets/imgs/plantas/hibisco.png" alt=""/>
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="planta" src="/assets/imgs/plantas/lavanda.png" alt=""/>
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

                <div className="parcela">
                    <img className="seleccionar" src="/assets/imgs/jardin/seleccionar.png" alt=""/>
                </div>

            </div>
            {/*Pongo aqui los botones inferiores para que al redimensionarse la pantalla, sigan debajo de las parcelas*/}
            <BotonesInferiores></BotonesInferiores>
        </main>
    )
}

export default Parcelas
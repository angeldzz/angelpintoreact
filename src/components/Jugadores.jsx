import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios'
export default class Jugadores extends Component {
    url = Global.urlEquipos
    state = {
        jugadores: []
    }
    loadJugadores = () => {
        let request = ""
        if(this.props.nombre !== ""){
            request = "api/Jugadores/BuscarJugadores/" + this.props.nombre
        }else{
            request = "api/Jugadores/JugadoresEquipos/" + this.props.equipo
        }
        axios.get(this.url + request).then(response => {
            console.log(response.data);
            this.setState({
                jugadores: response.data
            })
        })
    }
    componentDidMount = () => this.loadJugadores()
    componentDidUpdate = (oldProps) => {
        if (oldProps.nombre !== this.props.nombre) {
            this.loadJugadores()
        }else if(oldProps.equipo !== this.props.equipo){
            this.loadJugadores()
        }
    }
    render() {
        return (
            <div> 
                <table className='table table-info'>
                <thead>
                    <tr>
                        <th>Imagen</th>
                        <th>Nombre</th>
                        <th>Posición</th>
                        <th>Pais</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        this.state.jugadores.map((jugador,index) => {
                            return(
                                <tr>
                                    <td><img style={{width:"100px"}} src={jugador.imagen}/></td>
                                    <td>{jugador.nombre}</td>
                                    <td>{jugador.posicion}</td>
                                    <td>{jugador.pais}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table> 
            </div>
        )
    }
}

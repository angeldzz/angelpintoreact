import React, { Component } from 'react'
import Jugadores from './Jugadores'
import Global from '../Global'
import axios from 'axios'
export default class Buscador extends Component {
    url = Global.urlEquipos
    state = {
        equipos: [],
        nombreJugador: "",
        equiposeleccionado:""
    }
    cajaNombre = React.createRef()
    selectEquipo = React.createRef()

    loadEquipos  = () => {
        let request = "api/Equipos"
        axios.get(this.url + request).then(response => {
            this.setState({
                equipos: response.data
            })
        })
    }
    buscarPorEquipo = () => {
        this.setState({
            nombreJugador:"",
            equiposeleccionado: this.selectEquipo.current.value
        })
    }
    buscarPorJugador = () => {
        this.setState({
            equiposeleccionado:"",
            nombreJugador: this.cajaNombre.current.value
        })
    }
    componentDidMount = () => {
        this.loadEquipos()
    }
    
  render() {
    return (
      <div>
        <h1>Buscador jugadores</h1>
        <label>Nombre de jugador:</label>
        <input ref={this.cajaNombre} type="text" />
        <button onClick={this.buscarPorJugador}>Buscar por Jugador</button><br />
        <label>Seleccione equipo:</label>
        <select ref={this.selectEquipo}>
            {
                this.state.equipos.map((equipo, index) => {
                    return(
                        <option value={equipo.idEquipo} key={index}>{equipo.nombre}</option>
                    )
                })
            }
        </select>
        <button onClick={this.buscarPorEquipo}>Buscar por Equipo</button>
        {
            (this.state.nombreJugador !== "" || this.state.equiposeleccionado !== "") &&
            <Jugadores nombre={this.state.nombreJugador} equipo={this.state.equiposeleccionado}/>
        }
      </div>
    )
  }
}

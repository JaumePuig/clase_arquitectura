import {leerService} from '../services/leer.service.js';

export async function leer(req, res){
    res.send(await leerService());
}
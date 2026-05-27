/*
* File: app.js
* Author: Szép Andor
* Copyright: 2026, Szép Andor
* Group: Szoft IN
* Date: 2026-05-27
* Github: https://github.com/andorbandi/
* Licenc: MIT
*/

import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'
import { getResearchers } from './researcherService.js'

const doc = {
    researchersBody: document.querySelector('#researchersBody')
}

const researcherList = await getResearchers()

var rows = ''
researcherList.forEach(researcher => {
    var row = `
        <tr>
            <td>${researcher.full_name}</td>
            <td>${researcher.specialization}</td>
            <td>${researcher.affiliation}</td>
            <td>${researcher.experience_years}</td>
        </tr>
    `
    rows += row 
})
doc.researchersBody.innerHTML = rows
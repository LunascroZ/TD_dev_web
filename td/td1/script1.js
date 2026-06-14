document.addEventListener('DOMContentLoaded', function() {
const monForm = document.getElementById("formSecurity");
const monTab = document.getElementById("corpsTableau");
var ID = 3;

monForm.addEventListener('submit',function(event){
    event.preventDefault();
    let port = document.querySelector('input[name ="IP"]').value;
    let date =document.querySelector('input[name ="date"]').value;
    let ip_source = document.querySelector('input[name ="IP_Source"]').value;
    let type = document.querySelector('select[name ="type"]').value;
    let danger = document.querySelector('select[name ="severite"]').value;
    let action = document.querySelector('input[name ="action"]:checked').value; 

    if (port === "" || date === ""){
        alert("Un champ obligatoire a été oublié")
        return;
    }
    let newLine = monTab.insertRow();

    let celluleId = newLine.insertCell(0);
    celluleId.innerText = (ID <10) ? "00" + ID :
    (ID <100) ? "0" + ID : ID
    ID++;
    let celluleDate = newLine.insertCell(1);
    celluleDate.innerText = date.toString().split('-').reverse().join('/');
    let celluleIP = newLine.insertCell(2);
    celluleIP.innerText = ip_source.toString() + ":"+ port.toString();
    let celluleType = newLine.insertCell(3);
    celluleType.innerText = type;
    let celluleDanger = newLine.insertCell(4);
    celluleDanger.innerText = danger;
    let celluleAction = newLine.insertCell(5);
    celluleAction.innerText = (action="allow") ? "Autoriser" : "Bloquer";
    let cellulePoubelle = newLine.insertCell(6);
    let btnSupprimer = document.createElement('button');
    btnSupprimer.innerText = "🗑️";
    btnSupprimer.style.backgroundColor = "transparent"; 
    btnSupprimer.style.border = "none";
    btnSupprimer.style.cursor = "pointer";

    btnSupprimer.addEventListener('click', function(){
        if (confirm("Voulez-vous vraiment supprimer cette alerte ?")) {
            newLine.remove(); 
        }
    });

    cellulePoubelle.appendChild(btnSupprimer);
    });

})

const datos={
ingenieria:['Redes de computadoras','Bases de datos','Programación'],
derecho:['Derechos humanos','Derecho constitucional','Derecho civil'],
administracion:['Administración estratégica','Gestión empresarial','Liderazgo']
};
function buscar(){
 const area=document.getElementById('area').value;
 const r=document.getElementById('resultado');
 r.innerHTML='';
 datos[area].forEach(x=>r.innerHTML+=`<div class="item">${x}</div>`);
}
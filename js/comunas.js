document.addEventListener("DOMContentLoaded", function () {

    const comunasPorRegion = {
        arica: ["Arica","Camarones","Putre","General Lagos"],

        tarapaca: ["Iquique","Alto Hospicio","Pozo Almonte","Camiña","Colchane","Huara","Pica"],

        antofagasta: ["Antofagasta","Mejillones","Sierra Gorda","Taltal","Calama","Ollagüe","San Pedro de Atacama","Tocopilla","María Elena"],

        atacama: ["Copiapó","Caldera","Tierra Amarilla","Chañaral","Diego de Almagro","Vallenar","Freirina","Huasco","Alto del Carmen"],

        coquimbo: ["La Serena","Coquimbo","Andacollo","La Higuera","Vicuña","Paihuano","Ovalle","Monte Patria","Combarbalá","Punitaqui","Río Hurtado","Illapel","Salamanca","Los Vilos","Canela"],

        valparaiso: ["Valparaíso","Viña del Mar","Concón","Quilpué","Villa Alemana","Casablanca","Juan Fernández","San Antonio","Cartagena","El Tabo","El Quisco","Algarrobo","Santo Domingo","San Felipe","Los Andes","Calle Larga","Rinconada","San Esteban","Putaendo","Santa María","Catemu","Llaillay","Panquehue","Quillota","La Calera","La Cruz","Hijuelas","Nogales","Limache","Olmué"],

        metropolitana: ["Santiago","Cerrillos","Cerro Navia","Conchalí","El Bosque","Estación Central","Huechuraba","Independencia","La Cisterna","La Florida","La Granja","La Pintana","La Reina","Las Condes","Lo Barnechea","Lo Espejo","Lo Prado","Macul","Maipú","Ñuñoa","Pedro Aguirre Cerda","Peñalolén","Providencia","Pudahuel","Quilicura","Quinta Normal","Recoleta","Renca","San Joaquín","San Miguel","San Ramón","Vitacura","Puente Alto","Pirque","San José de Maipo","Colina","Lampa","Tiltil","Buin","Paine","San Bernardo","Calera de Tango","Talagante","Peñaflor","Isla de Maipo","El Monte","Padre Hurtado","Curacaví","María Pinto","Melipilla","Alhué"],

        ohiggins: ["Rancagua","Machalí","Graneros","Codegua","Doñihue","Olivar","Requínoa","Rengo","Malloa","San Vicente","Peumo","Pichidegua","Las Cabras","Coltauco","Coinco","Quinta de Tilcoco","Chimbarongo","Placilla","Nancagua","Santa Cruz","Palmilla","Peralillo","Chépica","Lolol","Paredones","Marchigüe","Pichilemu","Navidad","Litueche","La Estrella"],

        maule: ["Talca","San Clemente","Pelarco","Pencahue","Maule","Curepto","Constitución","Empedrado","Río Claro","Linares","Yerbas Buenas","Colbún","Longaví","Parral","Retiro","Villa Alegre","San Javier","Cauquenes","Pelluhue","Chanco","Curicó","Teno","Romeral","Molina","Sagrada Familia","Hualañé","Licantén","Vichuquén","Rauco"],

        nuble: ["Chillán","Chillán Viejo","Bulnes","San Ignacio","Quillón","Yungay","Pemuco","El Carmen","Pinto","Coihueco","San Carlos","Ñiquén","San Nicolás","Ninhue","Trehuaco","Quirihue","Cobquecura","Portezuelo","Ránquil"],

        biobio: ["Concepción","Talcahuano","San Pedro de la Paz","Chiguayante","Hualpén","Coronel","Lota","Tomé","Penco","Florida","Hualqui","Santa Juana","Los Ángeles","Cabrero","Yumbel","Laja","Nacimiento","Negrete","Mulchén","Quilaco","Quilleco","San Rosendo","Tucapel","Antuco"],

        araucania: ["Temuco","Padre Las Casas","Vilcún","Freire","Villarrica","Pucón","Curarrehue","Loncoche","Gorbea","Toltén","Angol","Renaico","Collipulli","Victoria","Ercilla","Traiguén","Lumaco","Purén","Los Sauces","Melipeuco","Cunco","Teodoro Schmidt","Carahue","Saavedra","Nueva Imperial","Cholchol","Galvarino","Perquenco","Lautaro"],

        losrios: ["Valdivia","Corral","Lanco","Mariquina","Máfil","Panguipulli","Paillaco","La Unión","Río Bueno","Lago Ranco","Futrono"],

        loslagos: ["Puerto Montt","Puerto Varas","Calbuco","Maullín","Los Muermos","Frutillar","Llanquihue","Ancud","Castro","Chonchi","Quellón","Dalcahue","Queilén","Quinchao","Osorno","Purranque","Río Negro","San Juan de la Costa","San Pablo","Chaitén","Futaleufú","Hualaihué","Palena"],

        aysen: ["Coyhaique","Aysén","Cisnes","Guaitecas","Chile Chico","Río Ibáñez","Cochrane","O’Higgins","Tortel"],

        magallanes: ["Punta Arenas","Puerto Natales","Porvenir","Primavera","Timaukel","Cabo de Hornos","Antártica"]
    };

    const regionSelect = document.getElementById("region");
    const comunaSelect = document.getElementById("comuna");

    regionSelect.addEventListener("change", function () {

        const region = this.value;
        comunaSelect.innerHTML = `<option selected disabled>Seleccione comuna</option>`;
        comunaSelect.disabled = false;

        comunasPorRegion[region].forEach(function (comuna) {
            const option = document.createElement("option");
            option.textContent = comuna;
            option.value = comuna.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s/g, "-");
            comunaSelect.appendChild(option);
        });
    });

});

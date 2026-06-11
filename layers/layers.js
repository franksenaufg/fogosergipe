var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_TerrasIndgenas_2 = new ol.format.GeoJSON();
var features_TerrasIndgenas_2 = format_TerrasIndgenas_2.readFeatures(json_TerrasIndgenas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TerrasIndgenas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TerrasIndgenas_2.addFeatures(features_TerrasIndgenas_2);
var lyr_TerrasIndgenas_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TerrasIndgenas_2, 
                style: style_TerrasIndgenas_2,
                popuplayertitle: 'Terras Indígenas',
                interactive: true,
                title: '<img src="styles/legend/TerrasIndgenas_2.png" /> Terras Indígenas'
            });
var format_UnidadesdeConservao_3 = new ol.format.GeoJSON();
var features_UnidadesdeConservao_3 = format_UnidadesdeConservao_3.readFeatures(json_UnidadesdeConservao_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UnidadesdeConservao_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UnidadesdeConservao_3.addFeatures(features_UnidadesdeConservao_3);
var lyr_UnidadesdeConservao_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UnidadesdeConservao_3, 
                style: style_UnidadesdeConservao_3,
                popuplayertitle: 'Unidades de Conservação',
                interactive: true,
                title: '<img src="styles/legend/UnidadesdeConservao_3.png" /> Unidades de Conservação'
            });
var format_Fogo2023_4 = new ol.format.GeoJSON();
var features_Fogo2023_4 = format_Fogo2023_4.readFeatures(json_Fogo2023_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fogo2023_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fogo2023_4.addFeatures(features_Fogo2023_4);
var lyr_Fogo2023_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fogo2023_4, 
                style: style_Fogo2023_4,
                popuplayertitle: 'Fogo 2023',
                interactive: true,
                title: '<img src="styles/legend/Fogo2023_4.png" /> Fogo 2023'
            });
var format_Fogo2024_5 = new ol.format.GeoJSON();
var features_Fogo2024_5 = format_Fogo2024_5.readFeatures(json_Fogo2024_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fogo2024_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fogo2024_5.addFeatures(features_Fogo2024_5);
var lyr_Fogo2024_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fogo2024_5, 
                style: style_Fogo2024_5,
                popuplayertitle: 'Fogo 2024',
                interactive: true,
                title: '<img src="styles/legend/Fogo2024_5.png" /> Fogo 2024'
            });
var format_Fogo2022_6 = new ol.format.GeoJSON();
var features_Fogo2022_6 = format_Fogo2022_6.readFeatures(json_Fogo2022_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fogo2022_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fogo2022_6.addFeatures(features_Fogo2022_6);
var lyr_Fogo2022_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fogo2022_6, 
                style: style_Fogo2022_6,
                popuplayertitle: 'Fogo 2022',
                interactive: true,
                title: '<img src="styles/legend/Fogo2022_6.png" /> Fogo 2022'
            });
var format_LimiteMunicipal_7 = new ol.format.GeoJSON();
var features_LimiteMunicipal_7 = format_LimiteMunicipal_7.readFeatures(json_LimiteMunicipal_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimiteMunicipal_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteMunicipal_7.addFeatures(features_LimiteMunicipal_7);
var lyr_LimiteMunicipal_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteMunicipal_7, 
                style: style_LimiteMunicipal_7,
                popuplayertitle: 'Limite Municipal',
                interactive: true,
                title: '<img src="styles/legend/LimiteMunicipal_7.png" /> Limite Municipal'
            });

lyr_GoogleRoad_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_TerrasIndgenas_2.setVisible(true);lyr_UnidadesdeConservao_3.setVisible(true);lyr_Fogo2023_4.setVisible(true);lyr_Fogo2024_5.setVisible(true);lyr_Fogo2022_6.setVisible(true);lyr_LimiteMunicipal_7.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_GoogleHybrid_1,lyr_TerrasIndgenas_2,lyr_UnidadesdeConservao_3,lyr_Fogo2023_4,lyr_Fogo2024_5,lyr_Fogo2022_6,lyr_LimiteMunicipal_7];
lyr_TerrasIndgenas_2.set('fieldAliases', {'fid': 'fid', 'gid': 'gid', 'terrai_cod': 'terrai_cod', 'terrai_nom': 'terrai_nom', 'etnia_nome': 'etnia_nome', 'municipio_': 'municipio_', 'uf_sigla': 'uf_sigla', 'superficie': 'superficie', 'fase_ti': 'fase_ti', 'modalidade': 'modalidade', 'reestudo_t': 'reestudo_t', 'cr': 'cr', 'faixa_fron': 'faixa_fron', 'undadm_cod': 'undadm_cod', 'undadm_nom': 'undadm_nom', 'undadm_sig': 'undadm_sig', 'dominio_un': 'dominio_un', 'data_atual': 'data_atual', 'epsg': 'epsg', });
lyr_UnidadesdeConservao_3.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'nomeuc': 'nomeuc', 'cnuc': 'cnuc', 'criacaoano': 'criacaoano', 'areahaalb': 'areahaalb', 'perimm': 'perimm', 'criacaoato': 'criacaoato', 'esferaadm': 'esferaadm', 'grupouc': 'grupouc', 'biomas': 'biomas', 'gregional': 'gregional', 'fusoabrang': 'fusoabrang', 'demarcacao': 'demarcacao', 'escalauc': 'escalauc', 'cat_IUCN': 'cat_IUCN', 'uf': 'uf', 'categoria_': 'categoria_', 'sigla_cate': 'sigla_cate', });
lyr_Fogo2023_4.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', });
lyr_Fogo2024_5.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', });
lyr_Fogo2022_6.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', });
lyr_LimiteMunicipal_7.set('fieldAliases', {'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'SIGLA_UF': 'SIGLA_UF', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'SIGLA_RG': 'SIGLA_RG', 'CD_CONCURB': 'CD_CONCURB', 'NM_CONCURB': 'NM_CONCURB', 'AREA_KM2': 'AREA_KM2', });
lyr_TerrasIndgenas_2.set('fieldImages', {'fid': '', 'gid': '', 'terrai_cod': '', 'terrai_nom': '', 'etnia_nome': '', 'municipio_': '', 'uf_sigla': '', 'superficie': '', 'fase_ti': '', 'modalidade': '', 'reestudo_t': '', 'cr': '', 'faixa_fron': '', 'undadm_cod': '', 'undadm_nom': '', 'undadm_sig': '', 'dominio_un': '', 'data_atual': '', 'epsg': '', });
lyr_UnidadesdeConservao_3.set('fieldImages', {'fid': '', 'id': '', 'nomeuc': '', 'cnuc': '', 'criacaoano': '', 'areahaalb': '', 'perimm': '', 'criacaoato': '', 'esferaadm': '', 'grupouc': '', 'biomas': '', 'gregional': '', 'fusoabrang': '', 'demarcacao': '', 'escalauc': '', 'cat_IUCN': '', 'uf': '', 'categoria_': '', 'sigla_cate': '', });
lyr_Fogo2023_4.set('fieldImages', {'fid': '', 'DN': '', });
lyr_Fogo2024_5.set('fieldImages', {'fid': '', 'DN': '', });
lyr_Fogo2022_6.set('fieldImages', {'fid': '', 'DN': '', });
lyr_LimiteMunicipal_7.set('fieldImages', {'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'SIGLA_UF': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'SIGLA_RG': 'TextEdit', 'CD_CONCURB': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'AREA_KM2': 'TextEdit', });
lyr_TerrasIndgenas_2.set('fieldLabels', {'fid': 'inline label - always visible', 'gid': 'inline label - always visible', 'terrai_cod': 'inline label - always visible', 'terrai_nom': 'inline label - always visible', 'etnia_nome': 'inline label - always visible', 'municipio_': 'inline label - always visible', 'uf_sigla': 'inline label - always visible', 'superficie': 'inline label - always visible', 'fase_ti': 'inline label - always visible', 'modalidade': 'inline label - always visible', 'reestudo_t': 'inline label - always visible', 'cr': 'inline label - always visible', 'faixa_fron': 'inline label - always visible', 'undadm_cod': 'inline label - always visible', 'undadm_nom': 'inline label - always visible', 'undadm_sig': 'inline label - always visible', 'dominio_un': 'inline label - always visible', 'data_atual': 'inline label - always visible', 'epsg': 'inline label - always visible', });
lyr_UnidadesdeConservao_3.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'nomeuc': 'inline label - always visible', 'cnuc': 'inline label - always visible', 'criacaoano': 'inline label - always visible', 'areahaalb': 'inline label - always visible', 'perimm': 'inline label - always visible', 'criacaoato': 'inline label - always visible', 'esferaadm': 'inline label - always visible', 'grupouc': 'inline label - always visible', 'biomas': 'inline label - always visible', 'gregional': 'inline label - always visible', 'fusoabrang': 'inline label - always visible', 'demarcacao': 'inline label - always visible', 'escalauc': 'inline label - always visible', 'cat_IUCN': 'inline label - always visible', 'uf': 'inline label - always visible', 'categoria_': 'inline label - always visible', 'sigla_cate': 'inline label - always visible', });
lyr_Fogo2023_4.set('fieldLabels', {'fid': 'inline label - always visible', 'DN': 'inline label - always visible', });
lyr_Fogo2024_5.set('fieldLabels', {'fid': 'inline label - always visible', 'DN': 'inline label - always visible', });
lyr_Fogo2022_6.set('fieldLabels', {'fid': 'inline label - always visible', 'DN': 'inline label - always visible', });
lyr_LimiteMunicipal_7.set('fieldLabels', {'CD_MUN': 'inline label - always visible', 'NM_MUN': 'inline label - always visible', 'CD_RGI': 'inline label - always visible', 'NM_RGI': 'inline label - always visible', 'CD_RGINT': 'inline label - always visible', 'NM_RGINT': 'inline label - always visible', 'CD_UF': 'inline label - always visible', 'NM_UF': 'inline label - always visible', 'SIGLA_UF': 'inline label - always visible', 'CD_REGIAO': 'inline label - always visible', 'NM_REGIAO': 'inline label - always visible', 'SIGLA_RG': 'inline label - always visible', 'CD_CONCURB': 'no label', 'NM_CONCURB': 'no label', 'AREA_KM2': 'inline label - always visible', });
lyr_LimiteMunicipal_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
var wms_layers = [];


        var lyr_ESRI_0 = new ol.layer.Tile({
            'title': 'ESRI',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_00Nepoconachtergrondkaart_1 = new ol.layer.Tile({
            'title': '00 Nepocon achtergrondkaart',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}.png'
            })
        });
var format_Compartiment_waterschap_2 = new ol.format.GeoJSON();
var features_Compartiment_waterschap_2 = format_Compartiment_waterschap_2.readFeatures(json_Compartiment_waterschap_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Compartiment_waterschap_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Compartiment_waterschap_2.addFeatures(features_Compartiment_waterschap_2);
var lyr_Compartiment_waterschap_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Compartiment_waterschap_2, 
                style: style_Compartiment_waterschap_2,
                popuplayertitle: 'Compartiment_waterschap',
                interactive: true,
    title: 'Compartiment_waterschap<br />\
    <img src="styles/legend/Compartiment_waterschap_2_0.png" /> 3<br />\
    <img src="styles/legend/Compartiment_waterschap_2_1.png" /> 7<br />\
    <img src="styles/legend/Compartiment_waterschap_2_2.png" /> 8<br />\
    <img src="styles/legend/Compartiment_waterschap_2_3.png" /> 11<br />\
    <img src="styles/legend/Compartiment_waterschap_2_4.png" /> 12<br />\
    <img src="styles/legend/Compartiment_waterschap_2_5.png" /> 19<br />\
    <img src="styles/legend/Compartiment_waterschap_2_6.png" /> 25<br />\
    <img src="styles/legend/Compartiment_waterschap_2_7.png" /> 33<br />\
    <img src="styles/legend/Compartiment_waterschap_2_8.png" /> 42<br />\
    <img src="styles/legend/Compartiment_waterschap_2_9.png" /> 44<br />\
    <img src="styles/legend/Compartiment_waterschap_2_10.png" /> <br />' });
var format_WaterbodemOnderzoek_3 = new ol.format.GeoJSON();
var features_WaterbodemOnderzoek_3 = format_WaterbodemOnderzoek_3.readFeatures(json_WaterbodemOnderzoek_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WaterbodemOnderzoek_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WaterbodemOnderzoek_3.addFeatures(features_WaterbodemOnderzoek_3);
var lyr_WaterbodemOnderzoek_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WaterbodemOnderzoek_3, 
                style: style_WaterbodemOnderzoek_3,
                popuplayertitle: 'WaterbodemOnderzoek',
                interactive: true,
    title: 'WaterbodemOnderzoek<br />\
    <img src="styles/legend/WaterbodemOnderzoek_3_0.png" /> 11.00<br />\
    <img src="styles/legend/WaterbodemOnderzoek_3_1.png" /> 14.70<br />\
    <img src="styles/legend/WaterbodemOnderzoek_3_2.png" /> 15.70<br />\
    <img src="styles/legend/WaterbodemOnderzoek_3_3.png" /> 20.00<br />\
    <img src="styles/legend/WaterbodemOnderzoek_3_4.png" /> 24.80<br />\
    <img src="styles/legend/WaterbodemOnderzoek_3_5.png" /> 25.50<br />\
    <img src="styles/legend/WaterbodemOnderzoek_3_6.png" /> 27.50<br />\
    <img src="styles/legend/WaterbodemOnderzoek_3_7.png" /> 31.20<br />\
    <img src="styles/legend/WaterbodemOnderzoek_3_8.png" /> 34.70<br />\
    <img src="styles/legend/WaterbodemOnderzoek_3_9.png" /> <br />' });
var format_damwand_ARK_kademuur_4 = new ol.format.GeoJSON();
var features_damwand_ARK_kademuur_4 = format_damwand_ARK_kademuur_4.readFeatures(json_damwand_ARK_kademuur_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_damwand_ARK_kademuur_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_damwand_ARK_kademuur_4.addFeatures(features_damwand_ARK_kademuur_4);
var lyr_damwand_ARK_kademuur_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_damwand_ARK_kademuur_4, 
                style: style_damwand_ARK_kademuur_4,
                popuplayertitle: 'damwand_ARK _ kademuur',
                interactive: false,
                title: '<img src="styles/legend/damwand_ARK_kademuur_4.png" /> damwand_ARK _ kademuur'
            });
var format_NattePlekken_5 = new ol.format.GeoJSON();
var features_NattePlekken_5 = format_NattePlekken_5.readFeatures(json_NattePlekken_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NattePlekken_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NattePlekken_5.addFeatures(features_NattePlekken_5);
var lyr_NattePlekken_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NattePlekken_5, 
                style: style_NattePlekken_5,
                popuplayertitle: 'NattePlekken',
                interactive: false,
                title: '<img src="styles/legend/NattePlekken_5.png" /> NattePlekken'
            });
var format_BoringenLozeRuimte_6 = new ol.format.GeoJSON();
var features_BoringenLozeRuimte_6 = format_BoringenLozeRuimte_6.readFeatures(json_BoringenLozeRuimte_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BoringenLozeRuimte_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BoringenLozeRuimte_6.addFeatures(features_BoringenLozeRuimte_6);
var lyr_BoringenLozeRuimte_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BoringenLozeRuimte_6, 
                style: style_BoringenLozeRuimte_6,
                popuplayertitle: 'Boringen Loze Ruimte',
                interactive: false,
    title: 'Boringen Loze Ruimte<br />\
    <img src="styles/legend/BoringenLozeRuimte_6_0.png" /> Loze Ruimte<br />\
    <img src="styles/legend/BoringenLozeRuimte_6_1.png" /> <br />' });
var format_Extra_boringAHN5_7 = new ol.format.GeoJSON();
var features_Extra_boringAHN5_7 = format_Extra_boringAHN5_7.readFeatures(json_Extra_boringAHN5_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Extra_boringAHN5_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Extra_boringAHN5_7.addFeatures(features_Extra_boringAHN5_7);
var lyr_Extra_boringAHN5_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Extra_boringAHN5_7, 
                style: style_Extra_boringAHN5_7,
                popuplayertitle: 'Extra_boringAHN5',
                interactive: false,
    title: 'Extra_boringAHN5<br />\
    <img src="styles/legend/Extra_boringAHN5_7_0.png" /> Storende Zandlaag<br />\
    <img src="styles/legend/Extra_boringAHN5_7_1.png" /> Geen kortsluiting<br />\
    <img src="styles/legend/Extra_boringAHN5_7_2.png" /> <br />' });
var format_Boringen_zuid_8 = new ol.format.GeoJSON();
var features_Boringen_zuid_8 = format_Boringen_zuid_8.readFeatures(json_Boringen_zuid_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Boringen_zuid_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Boringen_zuid_8.addFeatures(features_Boringen_zuid_8);
var lyr_Boringen_zuid_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Boringen_zuid_8, 
                style: style_Boringen_zuid_8,
                popuplayertitle: 'Boringen_zuid',
                interactive: false,
    title: 'Boringen_zuid<br />\
    <img src="styles/legend/Boringen_zuid_8_0.png" /> Storende Zandlaag<br />\
    <img src="styles/legend/Boringen_zuid_8_1.png" /> Geen kortsluiting<br />\
    <img src="styles/legend/Boringen_zuid_8_2.png" /> <br />' });
var format_Peilbuizen_9 = new ol.format.GeoJSON();
var features_Peilbuizen_9 = format_Peilbuizen_9.readFeatures(json_Peilbuizen_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Peilbuizen_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Peilbuizen_9.addFeatures(features_Peilbuizen_9);
var lyr_Peilbuizen_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Peilbuizen_9, 
                style: style_Peilbuizen_9,
                popuplayertitle: 'Peilbuizen',
                interactive: false,
    title: 'Peilbuizen<br />\
    <img src="styles/legend/Peilbuizen_9_0.png" /> -0.351<br />\
    <img src="styles/legend/Peilbuizen_9_1.png" /> -0.289<br />\
    <img src="styles/legend/Peilbuizen_9_2.png" /> -0.25<br />\
    <img src="styles/legend/Peilbuizen_9_3.png" /> -0.21<br />\
    <img src="styles/legend/Peilbuizen_9_4.png" /> -0.128<br />\
    <img src="styles/legend/Peilbuizen_9_5.png" /> 0.56<br />\
    <img src="styles/legend/Peilbuizen_9_6.png" /> <br />' });
var format_Project_Gebied_10 = new ol.format.GeoJSON();
var features_Project_Gebied_10 = format_Project_Gebied_10.readFeatures(json_Project_Gebied_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Project_Gebied_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Project_Gebied_10.addFeatures(features_Project_Gebied_10);
var lyr_Project_Gebied_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Project_Gebied_10, 
                style: style_Project_Gebied_10,
                popuplayertitle: 'Project_Gebied',
                interactive: true,
                title: '<img src="styles/legend/Project_Gebied_10.png" /> Project_Gebied'
            });
var group_Ondergrondgegevens = new ol.layer.Group({
                                layers: [lyr_Project_Gebied_10,],
                                fold: 'open',
                                title: 'Ondergrondgegevens'});
var group_GWS = new ol.layer.Group({
                                layers: [lyr_Peilbuizen_9,],
                                fold: 'open',
                                title: 'GWS'});
var group_Grondonderzoek = new ol.layer.Group({
                                layers: [lyr_BoringenLozeRuimte_6,lyr_Extra_boringAHN5_7,lyr_Boringen_zuid_8,],
                                fold: 'open',
                                title: 'Grondonderzoek'});
var group_AHN = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'AHN'});
var group_Topokaart = new ol.layer.Group({
                                layers: [lyr_00Nepoconachtergrondkaart_1,],
                                fold: 'close',
                                title: 'Topo kaart'});

lyr_ESRI_0.setVisible(true);lyr_00Nepoconachtergrondkaart_1.setVisible(true);lyr_Compartiment_waterschap_2.setVisible(true);lyr_WaterbodemOnderzoek_3.setVisible(true);lyr_damwand_ARK_kademuur_4.setVisible(true);lyr_NattePlekken_5.setVisible(true);lyr_BoringenLozeRuimte_6.setVisible(true);lyr_Extra_boringAHN5_7.setVisible(true);lyr_Boringen_zuid_8.setVisible(true);lyr_Peilbuizen_9.setVisible(true);lyr_Project_Gebied_10.setVisible(true);
var layersList = [lyr_ESRI_0,group_Topokaart,lyr_Compartiment_waterschap_2,lyr_WaterbodemOnderzoek_3,lyr_damwand_ARK_kademuur_4,lyr_NattePlekken_5,group_Grondonderzoek,group_GWS,group_Ondergrondgegevens];
lyr_Compartiment_waterschap_2.set('fieldAliases', {'id': 'id', 'cm_13-5_oc': 'cm_13-5_oc', 'cm_13-5-Mi': 'cm_13-5-Mi', 'cm_14-5': 'cm_14-5', 'cm_15-5': 'cm_15-5', });
lyr_WaterbodemOnderzoek_3.set('fieldAliases', {'id': 'id', 'Luthum%': 'Luthum%', });
lyr_damwand_ARK_kademuur_4.set('fieldAliases', {'id': 'id', });
lyr_NattePlekken_5.set('fieldAliases', {'id': 'id', });
lyr_BoringenLozeRuimte_6.set('fieldAliases', {'Boring': 'Boring', 'zand': 'zand', 'Onder_maai': 'Onder_maai', 'SAMPLE_1': 'SAMPLE_1', 'zand_boven': 'zand_boven', 'Zand_onder': 'Zand_onder', 'NAP_zand_B': 'NAP_zand_B', 'NAP_ZandO': 'NAP_ZandO', 'Peil_boven': 'Peil_boven', 'Peil_onder': 'Peil_onder', 'Bodemdiept': 'Bodemdiept', 'clash': 'clash', 'Loze ruimt': 'Loze ruimt', });
lyr_Extra_boringAHN5_7.set('fieldAliases', {'Boring': 'Boring', 'zand': 'zand', 'Onder_maai': 'Onder_maai', 'SAMPLE_1': 'SAMPLE_1', 'zand_boven': 'zand_boven', 'Zand_onder': 'Zand_onder', 'NAP_zand_B': 'NAP_zand_B', 'NAP_ZandO': 'NAP_ZandO', 'Peil_boven': 'Peil_boven', 'Peil_onder': 'Peil_onder', 'Bodemdiept': 'Bodemdiept', 'clash': 'clash', 'Loze ruimt': 'Loze ruimt', 'Water-mv': 'Water-mv', 'GWS_Nap': 'GWS_Nap', 'GWS_stand': 'GWS_stand', });
lyr_Boringen_zuid_8.set('fieldAliases', {'code': 'code', 'X': 'X', 'Y': 'Y', 'Zand': 'Zand', 'diepte': 'diepte', 'SAMPLE_1': 'SAMPLE_1', 'Max_diepte': 'Max_diepte', 'max_diep_1': 'max_diep_1', 'NAP_Zand': 'NAP_Zand', 'Link': 'Link', 'Link2': 'Link2', 'Link3': 'Link3', 'Peil_onder': 'Peil_onder', 'Peil_boven': 'Peil_boven', 'NAP_zand_b': 'NAP_zand_b', 'BodemDiept': 'BodemDiept', 'Clash': 'Clash', });
lyr_Peilbuizen_9.set('fieldAliases', {'code': 'code', 'X': 'X', 'Y': 'Y', 'Zand': 'Zand', 'diepte': 'diepte', 'SAMPLE_1': 'SAMPLE_1', 'Max_diepte': 'Max_diepte', 'max_diep_1': 'max_diep_1', 'NAP_Zand': 'NAP_Zand', 'Link': 'Link', 'Link2': 'Link2', 'Link3': 'Link3', 'Peil_onder': 'Peil_onder', 'Peil_boven': 'Peil_boven', 'NAP_zand_b': 'NAP_zand_b', 'BodemDiept': 'BodemDiept', 'Clash': 'Clash', 'water-mv': 'water-mv', 'GWS_Nap': 'GWS_Nap', 'GWS_stand': 'GWS_stand', 'Filtiter': 'Filtiter', 'GemetenGWS': 'GemetenGWS', 'Peil_NAP': 'Peil_NAP', });
lyr_Project_Gebied_10.set('fieldAliases', {'id': 'id', });
lyr_Compartiment_waterschap_2.set('fieldImages', {'id': 'TextEdit', 'cm_13-5_oc': 'TextEdit', 'cm_13-5-Mi': 'TextEdit', 'cm_14-5': 'TextEdit', 'cm_15-5': 'TextEdit', });
lyr_WaterbodemOnderzoek_3.set('fieldImages', {'id': 'TextEdit', 'Luthum%': 'TextEdit', });
lyr_damwand_ARK_kademuur_4.set('fieldImages', {'id': 'TextEdit', });
lyr_NattePlekken_5.set('fieldImages', {'id': 'TextEdit', });
lyr_BoringenLozeRuimte_6.set('fieldImages', {'Boring': 'TextEdit', 'zand': 'TextEdit', 'Onder_maai': 'TextEdit', 'SAMPLE_1': 'TextEdit', 'zand_boven': 'TextEdit', 'Zand_onder': 'TextEdit', 'NAP_zand_B': 'TextEdit', 'NAP_ZandO': 'TextEdit', 'Peil_boven': 'TextEdit', 'Peil_onder': 'TextEdit', 'Bodemdiept': 'TextEdit', 'clash': 'TextEdit', 'Loze ruimt': 'TextEdit', });
lyr_Extra_boringAHN5_7.set('fieldImages', {'Boring': 'TextEdit', 'zand': 'TextEdit', 'Onder_maai': 'TextEdit', 'SAMPLE_1': 'TextEdit', 'zand_boven': 'TextEdit', 'Zand_onder': 'TextEdit', 'NAP_zand_B': 'TextEdit', 'NAP_ZandO': 'TextEdit', 'Peil_boven': 'TextEdit', 'Peil_onder': 'TextEdit', 'Bodemdiept': 'TextEdit', 'clash': 'TextEdit', 'Loze ruimt': 'TextEdit', 'Water-mv': 'TextEdit', 'GWS_Nap': 'TextEdit', 'GWS_stand': 'TextEdit', });
lyr_Boringen_zuid_8.set('fieldImages', {'code': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Zand': 'TextEdit', 'diepte': 'TextEdit', 'SAMPLE_1': 'TextEdit', 'Max_diepte': 'TextEdit', 'max_diep_1': 'TextEdit', 'NAP_Zand': 'TextEdit', 'Link': 'TextEdit', 'Link2': 'Range', 'Link3': 'TextEdit', 'Peil_onder': 'TextEdit', 'Peil_boven': 'TextEdit', 'NAP_zand_b': 'TextEdit', 'BodemDiept': 'TextEdit', 'Clash': 'TextEdit', });
lyr_Peilbuizen_9.set('fieldImages', {'code': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Zand': 'TextEdit', 'diepte': 'TextEdit', 'SAMPLE_1': 'TextEdit', 'Max_diepte': 'TextEdit', 'max_diep_1': 'TextEdit', 'NAP_Zand': 'TextEdit', 'Link': 'TextEdit', 'Link2': 'TextEdit', 'Link3': 'TextEdit', 'Peil_onder': 'TextEdit', 'Peil_boven': 'TextEdit', 'NAP_zand_b': 'TextEdit', 'BodemDiept': 'TextEdit', 'Clash': 'TextEdit', 'water-mv': 'TextEdit', 'GWS_Nap': 'TextEdit', 'GWS_stand': 'TextEdit', 'Filtiter': 'TextEdit', 'GemetenGWS': 'TextEdit', 'Peil_NAP': 'TextEdit', });
lyr_Project_Gebied_10.set('fieldImages', {'id': 'TextEdit', });
lyr_Compartiment_waterschap_2.set('fieldLabels', {'id': 'no label', 'cm_13-5_oc': 'no label', 'cm_13-5-Mi': 'no label', 'cm_14-5': 'header label - always visible', 'cm_15-5': 'no label', });
lyr_WaterbodemOnderzoek_3.set('fieldLabels', {'id': 'no label', 'Luthum%': 'no label', });
lyr_damwand_ARK_kademuur_4.set('fieldLabels', {'id': 'no label', });
lyr_NattePlekken_5.set('fieldLabels', {'id': 'no label', });
lyr_BoringenLozeRuimte_6.set('fieldLabels', {'Boring': 'no label', 'zand': 'no label', 'Onder_maai': 'no label', 'SAMPLE_1': 'no label', 'zand_boven': 'no label', 'Zand_onder': 'no label', 'NAP_zand_B': 'no label', 'NAP_ZandO': 'no label', 'Peil_boven': 'no label', 'Peil_onder': 'no label', 'Bodemdiept': 'no label', 'clash': 'no label', 'Loze ruimt': 'no label', });
lyr_Extra_boringAHN5_7.set('fieldLabels', {'Boring': 'no label', 'zand': 'no label', 'Onder_maai': 'no label', 'SAMPLE_1': 'no label', 'zand_boven': 'no label', 'Zand_onder': 'no label', 'NAP_zand_B': 'no label', 'NAP_ZandO': 'no label', 'Peil_boven': 'no label', 'Peil_onder': 'no label', 'Bodemdiept': 'no label', 'clash': 'no label', 'Loze ruimt': 'no label', 'Water-mv': 'no label', 'GWS_Nap': 'no label', 'GWS_stand': 'no label', });
lyr_Boringen_zuid_8.set('fieldLabels', {'code': 'no label', 'X': 'no label', 'Y': 'no label', 'Zand': 'no label', 'diepte': 'no label', 'SAMPLE_1': 'no label', 'Max_diepte': 'no label', 'max_diep_1': 'no label', 'NAP_Zand': 'no label', 'Link': 'no label', 'Link2': 'no label', 'Link3': 'no label', 'Peil_onder': 'no label', 'Peil_boven': 'no label', 'NAP_zand_b': 'no label', 'BodemDiept': 'no label', 'Clash': 'no label', });
lyr_Peilbuizen_9.set('fieldLabels', {'code': 'no label', 'X': 'no label', 'Y': 'no label', 'Zand': 'no label', 'diepte': 'no label', 'SAMPLE_1': 'no label', 'Max_diepte': 'no label', 'max_diep_1': 'no label', 'NAP_Zand': 'no label', 'Link': 'no label', 'Link2': 'no label', 'Link3': 'no label', 'Peil_onder': 'no label', 'Peil_boven': 'no label', 'NAP_zand_b': 'no label', 'BodemDiept': 'no label', 'Clash': 'no label', 'water-mv': 'no label', 'GWS_Nap': 'no label', 'GWS_stand': 'no label', 'Filtiter': 'no label', 'GemetenGWS': 'no label', 'Peil_NAP': 'no label', });
lyr_Project_Gebied_10.set('fieldLabels', {'id': 'no label', });
lyr_Project_Gebied_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
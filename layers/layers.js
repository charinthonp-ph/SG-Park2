var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1 = new ol.format.GeoJSON();
var features_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1 = format_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1.readFeatures(json_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1.addFeatures(features_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1);
var lyr_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1, 
                style: style_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1,
                popuplayertitle: 'MP14SDCPPWPLANParksandOpenSpaceKML BFABUILDINGS',
                interactive: true,
                title: '<img src="styles/legend/MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1.png" /> MP14SDCPPWPLANParksandOpenSpaceKML BFABUILDINGS'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1];
lyr_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'ADDRESSBLOCKHOUSENUMBER': 'ADDRESSBLOCKHOUSENUMBER', 'ADDRESSBUILDINGNAME': 'ADDRESSBUILDINGNAME', 'ADDRESSFLOORNUMBER': 'ADDRESSFLOORNUMBER', 'ADDRESSPOSTALCODE': 'ADDRESSPOSTALCODE', 'ADDRESSSTREETNAME': 'ADDRESSSTREETNAME', 'ADDRESSTYPE': 'ADDRESSTYPE', 'HYPERLINK': 'HYPERLINK', 'LANDXADDRESSPOINT': 'LANDXADDRESSPOINT', 'LANDYADDRESSPOINT': 'LANDYADDRESSPOINT', 'PHOTOURL': 'PHOTOURL', 'INC_CRC': 'INC_CRC', 'FMEL_UPD_D': 'FMEL_UPD_D', 'ADDRESSUNITNUMBER': 'ADDRESSUNITNUMBER', 'snippet': 'snippet', });
lyr_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'ADDRESSBLOCKHOUSENUMBER': '', 'ADDRESSBUILDINGNAME': '', 'ADDRESSFLOORNUMBER': '', 'ADDRESSPOSTALCODE': '', 'ADDRESSSTREETNAME': '', 'ADDRESSTYPE': '', 'HYPERLINK': '', 'LANDXADDRESSPOINT': '', 'LANDYADDRESSPOINT': '', 'PHOTOURL': '', 'INC_CRC': '', 'FMEL_UPD_D': '', 'ADDRESSUNITNUMBER': '', 'snippet': '', });
lyr_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'ADDRESSBLOCKHOUSENUMBER': 'no label', 'ADDRESSBUILDINGNAME': 'no label', 'ADDRESSFLOORNUMBER': 'no label', 'ADDRESSPOSTALCODE': 'no label', 'ADDRESSSTREETNAME': 'no label', 'ADDRESSTYPE': 'no label', 'HYPERLINK': 'no label', 'LANDXADDRESSPOINT': 'no label', 'LANDYADDRESSPOINT': 'no label', 'PHOTOURL': 'no label', 'INC_CRC': 'no label', 'FMEL_UPD_D': 'no label', 'ADDRESSUNITNUMBER': 'no label', 'snippet': 'no label', });
lyr_MP14SDCPPWPLANParksandOpenSpaceKMLBFABUILDINGS_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
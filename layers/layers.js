ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([101.025270, 3.211644, 102.011870, 3.739735]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'Open Street Map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_StateBoundary_3 = new ol.format.GeoJSON();
var features_StateBoundary_3 = format_StateBoundary_3.readFeatures(json_StateBoundary_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_StateBoundary_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_StateBoundary_3.addFeatures(features_StateBoundary_3);
var lyr_StateBoundary_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_StateBoundary_3,
maxResolution:840.1339845678589,
 
                style: style_StateBoundary_3,
                popuplayertitle: 'State Boundary',
                interactive: false,
                title: '<img src="styles/legend/StateBoundary_3.png" /> State Boundary'
            });
var format_SgSelangorBasinInverse_4 = new ol.format.GeoJSON();
var features_SgSelangorBasinInverse_4 = format_SgSelangorBasinInverse_4.readFeatures(json_SgSelangorBasinInverse_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SgSelangorBasinInverse_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SgSelangorBasinInverse_4.addFeatures(features_SgSelangorBasinInverse_4);
var lyr_SgSelangorBasinInverse_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SgSelangorBasinInverse_4, 
                style: style_SgSelangorBasinInverse_4,
                popuplayertitle: 'Sg Selangor Basin (Inverse)',
                interactive: false,
                title: '<img src="styles/legend/SgSelangorBasinInverse_4.png" /> Sg Selangor Basin (Inverse)'
            });
var format_SgSelangorBasin_5 = new ol.format.GeoJSON();
var features_SgSelangorBasin_5 = format_SgSelangorBasin_5.readFeatures(json_SgSelangorBasin_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SgSelangorBasin_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SgSelangorBasin_5.addFeatures(features_SgSelangorBasin_5);
var lyr_SgSelangorBasin_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SgSelangorBasin_5,
maxResolution:560.0893230452392,
 
                style: style_SgSelangorBasin_5,
                popuplayertitle: 'Sg Selangor Basin',
                interactive: false,
                title: '<img src="styles/legend/SgSelangorBasin_5.png" /> Sg Selangor Basin'
            });
var format_SgSelangorTributary_6 = new ol.format.GeoJSON();
var features_SgSelangorTributary_6 = format_SgSelangorTributary_6.readFeatures(json_SgSelangorTributary_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SgSelangorTributary_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SgSelangorTributary_6.addFeatures(features_SgSelangorTributary_6);
var lyr_SgSelangorTributary_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SgSelangorTributary_6,
maxResolution:280.0446615226196,
 
                style: style_SgSelangorTributary_6,
                popuplayertitle: 'Sg Selangor Tributary',
                interactive: true,
                title: '<img src="styles/legend/SgSelangorTributary_6.png" /> Sg Selangor Tributary'
            });
var format_SgSelangor_7 = new ol.format.GeoJSON();
var features_SgSelangor_7 = format_SgSelangor_7.readFeatures(json_SgSelangor_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SgSelangor_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SgSelangor_7.addFeatures(features_SgSelangor_7);
var lyr_SgSelangor_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SgSelangor_7,
maxResolution:560.0893230452392,
 
                style: style_SgSelangor_7,
                popuplayertitle: 'Sg Selangor',
                interactive: true,
                title: '<img src="styles/legend/SgSelangor_7.png" /> Sg Selangor'
            });
var format_Hospital_8 = new ol.format.GeoJSON();
var features_Hospital_8 = format_Hospital_8.readFeatures(json_Hospital_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Hospital_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hospital_8.addFeatures(features_Hospital_8);
var lyr_Hospital_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hospital_8, 
                style: style_Hospital_8,
                popuplayertitle: 'Hospital',
                interactive: true,
                title: '<img src="styles/legend/Hospital_8.png" /> Hospital'
            });
var format_STP_9 = new ol.format.GeoJSON();
var features_STP_9 = format_STP_9.readFeatures(json_STP_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_STP_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_STP_9.addFeatures(features_STP_9);
var lyr_STP_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_STP_9, 
                style: style_STP_9,
                popuplayertitle: 'STP',
                interactive: true,
                title: '<img src="styles/legend/STP_9.png" /> STP'
            });
var format_WTP_10 = new ol.format.GeoJSON();
var features_WTP_10 = format_WTP_10.readFeatures(json_WTP_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_WTP_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WTP_10.addFeatures(features_WTP_10);
var lyr_WTP_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WTP_10,
maxResolution:140.0223307613098,
 
                style: style_WTP_10,
                popuplayertitle: 'WTP',
                interactive: true,
                title: '<img src="styles/legend/WTP_10.png" /> WTP'
            });
var format_AquacultureSite_11 = new ol.format.GeoJSON();
var features_AquacultureSite_11 = format_AquacultureSite_11.readFeatures(json_AquacultureSite_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_AquacultureSite_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AquacultureSite_11.addFeatures(features_AquacultureSite_11);
var lyr_AquacultureSite_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AquacultureSite_11,
maxResolution:560.0893230452392,
 
                style: style_AquacultureSite_11,
                popuplayertitle: 'Aquaculture Site',
                interactive: true,
                title: '<img src="styles/legend/AquacultureSite_11.png" /> Aquaculture Site'
            });
var format_SamplingStn_12 = new ol.format.GeoJSON();
var features_SamplingStn_12 = format_SamplingStn_12.readFeatures(json_SamplingStn_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SamplingStn_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SamplingStn_12.addFeatures(features_SamplingStn_12);
var lyr_SamplingStn_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SamplingStn_12, 
                style: style_SamplingStn_12,
                popuplayertitle: 'Sampling Stn',
                interactive: true,
                title: '<img src="styles/legend/SamplingStn_12.png" /> Sampling Stn'
            });
var group_WebmapSgSelangor = new ol.layer.Group({
                                layers: [lyr_StateBoundary_3,lyr_SgSelangorBasinInverse_4,lyr_SgSelangorBasin_5,lyr_SgSelangorTributary_6,lyr_SgSelangor_7,lyr_Hospital_8,lyr_STP_9,lyr_WTP_10,lyr_AquacultureSite_11,lyr_SamplingStn_12,],
                                fold: 'open',
                                title: 'Webmap Sg Selangor'});

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_StateBoundary_3.setVisible(true);lyr_SgSelangorBasinInverse_4.setVisible(true);lyr_SgSelangorBasin_5.setVisible(true);lyr_SgSelangorTributary_6.setVisible(true);lyr_SgSelangor_7.setVisible(true);lyr_Hospital_8.setVisible(true);lyr_STP_9.setVisible(true);lyr_WTP_10.setVisible(true);lyr_AquacultureSite_11.setVisible(true);lyr_SamplingStn_12.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleMaps_1,lyr_GoogleSatellite_2,group_WebmapSgSelangor];
lyr_StateBoundary_3.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'ID_1': 'ID_1', 'NAME_1': 'NAME_1', 'TYPE_1': 'TYPE_1', 'ENGTYPE_1': 'ENGTYPE_1', 'NL_NAME_1': 'NL_NAME_1', 'VARNAME_1': 'VARNAME_1', });
lyr_SgSelangorBasinInverse_4.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'FCD': 'FCD', 'FNM': 'FNM', 'NAM': 'NAM', 'ARM': 'ARM', 'STATE': 'STATE', 'CATEGORY': 'CATEGORY', 'GlobalID': 'GlobalID', 'SHAPE_STAr': 'SHAPE_STAr', 'SHAPE_STLe': 'SHAPE_STLe', });
lyr_SgSelangorBasin_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'FCD': 'FCD', 'FNM': 'FNM', 'NAM': 'NAM', 'ARM': 'ARM', 'STATE': 'STATE', 'CATEGORY': 'CATEGORY', 'GlobalID': 'GlobalID', 'SHAPE_STAr': 'SHAPE_STAr', 'SHAPE_STLe': 'SHAPE_STLe', });
lyr_SgSelangorTributary_6.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'name': 'name', });
lyr_SgSelangor_7.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'name': 'name', });
lyr_Hospital_8.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_STP_9.set('fieldAliases', {'NO': 'NO', 'NAME': 'NAME', 'COORDINATE': 'COORDINATE', 'LAT. (Y)': 'LAT. (Y)', 'LONG. (X)': 'LONG. (X)', });
lyr_WTP_10.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_AquacultureSite_11.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_SamplingStn_12.set('fieldAliases', {'NAME': 'NAME', 'LAT (Y)': 'LAT (Y)', 'LONG (X)': 'LONG (X)', 'COORDINATE': 'COORDINATE', 'CLASS': 'CLASS', 'NO': 'NO', });
lyr_StateBoundary_3.set('fieldImages', {'ID_0': 'TextEdit', 'ISO': 'TextEdit', 'NAME_0': 'TextEdit', 'ID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'TYPE_1': 'TextEdit', 'ENGTYPE_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'VARNAME_1': 'TextEdit', });
lyr_SgSelangorBasinInverse_4.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'FCD': 'TextEdit', 'FNM': 'TextEdit', 'NAM': 'TextEdit', 'ARM': 'TextEdit', 'STATE': 'TextEdit', 'CATEGORY': 'TextEdit', 'GlobalID': 'TextEdit', 'SHAPE_STAr': 'TextEdit', 'SHAPE_STLe': 'TextEdit', });
lyr_SgSelangorBasin_5.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'FCD': 'TextEdit', 'FNM': 'TextEdit', 'NAM': 'TextEdit', 'ARM': 'TextEdit', 'STATE': 'TextEdit', 'CATEGORY': 'TextEdit', 'GlobalID': 'TextEdit', 'SHAPE_STAr': 'TextEdit', 'SHAPE_STLe': 'TextEdit', });
lyr_SgSelangorTributary_6.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'name': 'TextEdit', });
lyr_SgSelangor_7.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'name': 'TextEdit', });
lyr_Hospital_8.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_STP_9.set('fieldImages', {'NO': 'CheckBox', 'NAME': 'TextEdit', 'COORDINATE': 'TextEdit', 'LAT. (Y)': 'TextEdit', 'LONG. (X)': 'TextEdit', });
lyr_WTP_10.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_AquacultureSite_11.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_SamplingStn_12.set('fieldImages', {'NAME': 'TextEdit', 'LAT (Y)': 'TextEdit', 'LONG (X)': 'TextEdit', 'COORDINATE': 'TextEdit', 'CLASS': 'TextEdit', 'NO': '', });
lyr_StateBoundary_3.set('fieldLabels', {'ID_0': 'no label', 'ISO': 'no label', 'NAME_0': 'no label', 'ID_1': 'no label', 'NAME_1': 'no label', 'TYPE_1': 'no label', 'ENGTYPE_1': 'no label', 'NL_NAME_1': 'no label', 'VARNAME_1': 'no label', });
lyr_SgSelangorBasinInverse_4.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'FCD': 'no label', 'FNM': 'no label', 'NAM': 'no label', 'ARM': 'no label', 'STATE': 'no label', 'CATEGORY': 'no label', 'GlobalID': 'no label', 'SHAPE_STAr': 'no label', 'SHAPE_STLe': 'no label', });
lyr_SgSelangorBasin_5.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'FCD': 'no label', 'FNM': 'no label', 'NAM': 'no label', 'ARM': 'no label', 'STATE': 'no label', 'CATEGORY': 'no label', 'GlobalID': 'no label', 'SHAPE_STAr': 'no label', 'SHAPE_STLe': 'no label', });
lyr_SgSelangorTributary_6.set('fieldLabels', {'fid': 'hidden field', 'full_id': 'hidden field', 'name': 'no label', });
lyr_SgSelangor_7.set('fieldLabels', {'fid': 'hidden field', 'full_id': 'hidden field', 'name': 'no label', });
lyr_Hospital_8.set('fieldLabels', {'id': 'hidden field', 'Name': 'no label', });
lyr_STP_9.set('fieldLabels', {'NO': 'hidden field', 'NAME': 'no label', 'COORDINATE': 'hidden field', 'LAT. (Y)': 'hidden field', 'LONG. (X)': 'hidden field', });
lyr_WTP_10.set('fieldLabels', {'id': 'hidden field', 'Name': 'no label', });
lyr_AquacultureSite_11.set('fieldLabels', {'id': 'hidden field', 'Name': 'no label', });
lyr_SamplingStn_12.set('fieldLabels', {'NAME': 'inline label - always visible', 'LAT (Y)': 'hidden field', 'LONG (X)': 'hidden field', 'COORDINATE': 'inline label - always visible', 'CLASS': 'hidden field', 'NO': 'no label', });
lyr_SamplingStn_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
import React, { Fragment } from 'react';

import { commonSourceTypes, dataFields } from '../../config/data-fields-config';
import DataEntry from '../data-components/data-entry';
import SelectDataEntry from '../data-components/select-data-entry';
import withCopyEdit from '../data-container';
import Verification from '../data-components/verification';
import { CategoryViewProps } from './category-view-props';
import InfoBox from '../../components/info-box';
import { DataEntryGroup } from '../data-components/data-entry-group';
import { MultiDataEntry } from '../data-components/multi-data-entry/multi-data-entry';
import { LogicalDataEntry } from '../data-components/logical-data-entry/logical-data-entry';
import NumericDataEntry from '../data-components/numeric-data-entry';
import { useDisplayPreferences } from '../../displayPreferences-context';
import { DynamicsBuildingPane, DynamicsDataEntry } from './dynamics/dynamics-data-entry';
import { FieldRow } from '../data-components/field-row';
import { BuildingMapTileset } from '../../config/tileserver-config';
import DresdenAgeView from './dresden/age';

/**
* Age & History view/edit section
*/
const AgeHistoryView: React.FunctionComponent<CategoryViewProps> = (props) => {
    const currentYear = new Date().getFullYear();

    const building = props.building;
    const thisYear = (new Date()).getFullYear();
    const currentBuildingConstructionYear = building.date_year || undefined;

    const { historicData, historicDataSwitchOnClick, darkLightTheme } = useDisplayPreferences();
    const { historicMap, historicMapSwitchOnClick } = useDisplayPreferences();

    const switchToSurvivalMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('survival_status');
        historicMapSwitchOnClick(e);
        
        if (historicData === 'enabled') {
           historicDataSwitchOnClick(e);
        }
    }

    const switchToSurvivalDataStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('survival_status');
        historicDataSwitchOnClick(e);

        if (historicMap === 'enabled') {
            historicMapSwitchOnClick(e);
        }
    }

    const switchToHistoricalPeriodMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('typology_style_period')
    }

    const switchToAgeMapStyle = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        switchToMapStyleHideHistoricMaps(event, 'date_year')
    }

    const switchToAgeInferredMapStyle = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        switchToMapStyleHideHistoricMaps(event, 'age_inferred')
    }

    const switchToAgeCladdingMapStyle = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        switchToMapStyleHideHistoricMaps(event, 'cladding_year')
    }

    const switchToAgeExtensionMapStyle = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        switchToMapStyleHideHistoricMaps(event, 'extension_year')
    }

    const switchToAgeRetrofitMapStyle = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        switchToMapStyleHideHistoricMaps(event, 'retrofit_year')
    }

    const switchToMapStyleHideHistoricMaps = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>, map_style: BuildingMapTileset) => {
        event.preventDefault();
        if (historicData === 'enabled') {
            historicDataSwitchOnClick(event);
        }
        if (historicMap === 'enabled') {
            historicMapSwitchOnClick(event);
        }
        props.onMapColourScale(map_style);
    }

    const queryParameters = new URLSearchParams(window.location.search);
    const subcat = queryParameters.get("sc");

    return (
        <Fragment>
            {/* Colouring Dresden */}
            <DresdenAgeView {...props} />
        </Fragment>
    );
};

const AgeHistoryContainer = withCopyEdit(AgeHistoryView);

export default AgeHistoryContainer;

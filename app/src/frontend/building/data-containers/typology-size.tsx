import React, { Fragment } from 'react';

import { commonSourceTypes, dataFields } from '../../config/data-fields-config';
import { Category } from '../../config/categories-config';
import DataEntry from '../data-components/data-entry';
import NumericDataEntry from '../data-components/numeric-data-entry';
import SelectDataEntry from '../data-components/select-data-entry';
import Verification from '../data-components/verification';
import withCopyEdit from '../data-container';

import { CategoryViewProps } from './category-view-props';
import InfoBox from '../../components/info-box';
import { DataEntryGroup } from '../data-components/data-entry-group';
import { MultiDataEntry } from '../data-components/multi-data-entry/multi-data-entry';
import { useDisplayPreferences } from '../../displayPreferences-context';
import { LogicalDataEntry } from '../data-components/logical-data-entry/logical-data-entry';
import DresdenTypeView from './dresden/type';
import DresdenSizeView from './dresden/size';

/**
* Typology & Size view/edit section
*/
const TypologySizeView: React.FunctionComponent<CategoryViewProps> = (props) => {
    
    const switchToClassificationMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('typology_classification')
    }
    const switchToDynamicClassificationMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('typology_dynamic_classification')
    }
    const switchToAttachmentMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('building_attachment_form')
    }
    const switchToLandUseMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('original_landuse')
    }

    // Calculate the total number of floors
    let total_floors = 0;

    if (props.building.size_storeys_attic != null) {
        total_floors += props.building.size_storeys_attic;
    }
    if (props.building.size_storeys_core != null) {
        total_floors += props.building.size_storeys_core;
    }
    if (props.building.size_storeys_basement != null) {
        total_floors += props.building.size_storeys_basement;
    }

    const queryParameters = new URLSearchParams(window.location.search);
    const subcat = queryParameters.get("sc");

    return (
        <Fragment>
            {/* Colouring Dresden */}
            <DresdenTypeView {...props} />
            <DresdenSizeView {...props} />
        </Fragment>
    );
    };
const TypologySizeContainer = withCopyEdit(TypologySizeView);

export default TypologySizeContainer;

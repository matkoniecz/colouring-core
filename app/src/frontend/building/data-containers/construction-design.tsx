import React, { Fragment } from 'react';

import { commonSourceTypes, dataFields } from '../../config/data-fields-config';
import { Category } from '../../config/categories-config';
import DataEntry from '../data-components/data-entry';
import { DataEntryGroup } from '../data-components/data-entry-group';
import NumericDataEntry from '../data-components/numeric-data-entry';
import SelectDataEntry from '../data-components/select-data-entry';
import Verification from '../data-components/verification';
import withCopyEdit from '../data-container';

import { CategoryViewProps } from './category-view-props';
import { MultiDataEntry } from '../data-components/multi-data-entry/multi-data-entry';
import { LogicalDataEntry } from '../data-components/logical-data-entry/logical-data-entry';
import InfoBox from '../../components/info-box';
import DresdenConstructionView from './dresden/construction';

/**
* Construction & Design view/edit section
*/
const ConstructionDesignView: React.FunctionComponent<CategoryViewProps> = (props) => {
    
    const queryParameters = new URLSearchParams(window.location.search);
    const subcat = queryParameters.get("sc");

    const currentYear = new Date().getFullYear();

    const switchToCoreMaterialMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('construction_core_material')
    }
    const switchToStructuralSystemMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('construction_structural_system')
    }
    const switchToFoundationsMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('construction_foundation')
    }
    const switchToRoofShapeMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('construction_roof_shape')
    }
    const switchToRoofCoveringsMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('construction_roof_covering')
    }
    const switchToWindowFrameMaterialMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('construction_material_window_frame')
    }
    
    return (
        <Fragment>
            {/* Colouring Dresden */}
            <DresdenConstructionView {...props} />
        </Fragment>
    )
};
const ConstructionDesignContainer = withCopyEdit(ConstructionDesignView);

export default ConstructionDesignContainer;

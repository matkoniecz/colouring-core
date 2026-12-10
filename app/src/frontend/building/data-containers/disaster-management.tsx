import React, { useState } from 'react';
import InfoBox from '../../components/info-box';
import { dataFields } from '../../config/data-fields-config';
import DataEntry from '../data-components/data-entry';
import { DataEntryGroup } from '../data-components/data-entry-group';
import SelectDataEntry from '../data-components/select-data-entry';
import withCopyEdit from '../data-container';
import Verification from '../data-components/verification';
import { CategoryViewProps } from './category-view-props';
import { useDisplayPreferences } from '../../displayPreferences-context';
import { MultiDataEntry } from '../data-components/multi-data-entry/multi-data-entry';
import DataPickerDateEntry from '../data-components/date-picker-data-entry';
import DresdenResilienceView from './dresden/resilience';

/**
* Disaster management view/edit section
*/
const DisasterManagementView: React.FunctionComponent<CategoryViewProps> = (props) => {
    
    const queryParameters = new URLSearchParams(window.location.search);
    const subcat = queryParameters.get("sc");

    const switchToIsSeverityMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('disaster_severity')
    }
    const switchToResilienceMapStyle = (e) => {
        e.preventDefault();
        props.onMapColourScale('dynamics_demolished_count')
    }

    return (<>
            {/* Colouring Dresden */}
            <DresdenResilienceView {...props} />
    </>)
};

const DisasterManagementContainer = withCopyEdit(DisasterManagementView);

export default DisasterManagementContainer;

import { Building, BuildingAttributes } from '../../models/building';
import { BuildingMapTileset } from '../../config/tileserver-config';

interface CopyProps {
    copying: boolean;
    toggleCopying: () => void;
    toggleCopyAttribute: (key: string) => void;
    copyingKey: (key: string) => boolean;
}

interface CategoryViewProps {
    intro: string;
    building: Building;
    mode: 'view' | 'edit' | 'multi-edit';
    edited: boolean;
    copy: CopyProps;
    onChange: (key: string, value: any) => void;
    /** slug may be a list of attributes, verified together in a single request */
    onVerify: (slug: string | string[], verify: boolean, x: number, y: number) => void;

    /* Special handler for adding and immediately saving a new item of an array-like attribute */
    onSaveAdd: (slug: string, newItem: any) => void;

    /* Special handler for setting a value and immediately saving */
    onSaveChange: (slug: string, value: any) => void;

    user_verified: any;
    user?: any;

    mapColourScale: BuildingMapTileset;
    onMapColourScale: (x: BuildingMapTileset) => void;
}

export {
    CategoryViewProps,
    CopyProps
};

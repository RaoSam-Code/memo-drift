import * as Select from "@radix-ui/react-select";
import React from "react";
import { Check, ChevronDown } from "lucide-react";
import styles from './StatusSelect.module.css';

export type NoteStatus = 'Normal' | 'Error' | 'Pending' | 'Canceled' | 'Reviewing';

const menuItems = [
    {
        label: "Normal",
        statusColorClass: styles.textBlue600,
        statusBgClass: styles.bgBlue600,
    },
    {
        label: "Error",
        statusColorClass: styles.textRed600,
        statusBgClass: styles.bgRed600,
    },
    {
        label: "Pending",
        statusColorClass: styles.textTeal600,
        statusBgClass: styles.bgTeal600,
    },
    {
        label: "Canceled",
        statusColorClass: styles.textGray600,
        statusBgClass: styles.bgGray300,
    },
    {
        label: "Reviewing",
        statusColorClass: styles.textFuchsia600,
        statusBgClass: styles.bgFuchsia600,
    },
];

interface StatusSelectProps {
    value?: NoteStatus;
    onChange: (value: NoteStatus) => void;
}

export const StatusSelect: React.FC<StatusSelectProps> = ({ value = 'Normal', onChange }) => {
    // Find index of current value, default to 0
    const currentIdx = menuItems.findIndex(item => item.label === value);
    const safeIdx = currentIdx >= 0 ? currentIdx : 0;
    const currentItem = menuItems[safeIdx];

    const handleValueChange = (valString: string) => {
        const idx = parseInt(valString);
        onChange(menuItems[idx].label as NoteStatus);
    };

    return (
        <Select.Root value={safeIdx.toString()} onValueChange={handleValueChange}>
            <div className={styles.container}>
                <Select.Trigger className={styles.trigger}>
                    <Select.Value aria-label={value}>
                        <div className={styles.valueContainer}>
                            <span className={styles.label}>Status</span>
                            <span className={`${styles.dot} ${currentItem.statusBgClass}`}></span>
                            <span className={`${styles.itemLabel} ${currentItem.statusColorClass}`}>
                                {currentItem.label}
                            </span>
                        </div>
                    </Select.Value>
                    <Select.Icon className={styles.icon}>
                        <ChevronDown size={16} />
                    </Select.Icon>
                </Select.Trigger>
                <Select.Portal>
                    <Select.Content
                        position="popper"
                        sideOffset={5}
                        className={styles.content}
                    >
                        <Select.Viewport className={styles.viewport}>
                            {menuItems.map((item, idx) => (
                                <SelectItem key={idx} value={idx.toString()} statusBgClass={item.statusBgClass}>
                                    {item.label}
                                </SelectItem>
                            ))}
                        </Select.Viewport>
                    </Select.Content>
                </Select.Portal>
            </div>
        </Select.Root>
    );
};

const SelectItem = React.forwardRef<HTMLDivElement, Select.SelectItemProps & { statusBgClass: string }>(
    ({ children, className, statusBgClass, ...props }, forwardedRef) => {
        return (
            <Select.Item
                className={`${styles.item} ${className || ''}`}
                {...props}
                ref={forwardedRef}
            >
                <Select.ItemText>
                    <div className={styles.itemTextContainer}>
                        <span className={`${styles.dot} ${statusBgClass}`}></span>
                        {children}
                    </div>
                </Select.ItemText>
                <Select.ItemIndicator>
                    <Check size={16} className={styles.checkIcon} />
                </Select.ItemIndicator>
            </Select.Item>
        );
    }
);

'use client';

import { useFilters } from '@/hooks/useFilters';
import { Select, SelectItem, Slider, Spinner, Switch } from '@nextui-org/react';

export default function Filters() {
    const { genderList, orderByList, filters, selectAge, selectGender,
        selectOrder, clientLoaded, isPending, totalCount, selectWithPhoto } = useFilters();

    return (
        <section className='nm-filters' aria-label='Filter people'>
            <div className='nm-filters__inner'>
                <p className='nm-filters__count' aria-live='polite'>
                    {isPending ? <Spinner size='sm' color='primary' aria-label='Updating results' /> : <strong>{totalCount}</strong>}
                    <span>{totalCount === 1 ? 'person to meet' : 'people to meet'}</span>
                </p>

                <div className='nm-filters__group' role='group' aria-label='Show'>
                    {genderList.map(({ icon: Icon, value }) => (
                        <button
                            key={value}
                            type='button'
                            className='nm-chip'
                            aria-pressed={filters.gender.includes(value)}
                            onClick={() => selectGender(value)}
                        >
                            <Icon size={18} aria-hidden='true' />
                            {value === 'female' ? 'Women' : 'Men'}
                        </button>
                    ))}
                </div>

                <div className='nm-filters__age'>
                    <Slider
                        label={clientLoaded && 'Age range'}
                        color='primary'
                        size='sm'
                        minValue={18}
                        maxValue={100}
                        defaultValue={filters.ageRange}
                        onChangeEnd={(value) => selectAge(value as number[])}
                        aria-label='Age range slider'
                    />
                </div>

                <div className='nm-filters__photo'>
                    <Switch
                        color='primary'
                        defaultSelected
                        size='sm'
                        onChange={selectWithPhoto}
                    >
                        With photo
                    </Switch>
                </div>

                <div className='nm-filters__order'>
                    <Select
                        size='sm'
                        fullWidth
                        label='Order by'
                        variant='bordered'
                        color='primary'
                        aria-label='Order by selector'
                        selectedKeys={new Set([filters.orderBy])}
                        onSelectionChange={selectOrder}
                    >
                        {orderByList.map(item => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.label}
                            </SelectItem>
                        ))}
                    </Select>
                </div>
            </div>
        </section>
    )
}

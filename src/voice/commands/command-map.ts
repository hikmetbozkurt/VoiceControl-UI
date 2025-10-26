/**
 * Command mapping for truck configuration
 * Maps spoken phrases to dropdown selections
 */

export interface CommandAction {
  field: TruckConfigField;
  value: string;
  displayValue: string;
}

export type TruckConfigField = 'cabType' | 'axleConfig' | 'enginePower' | 'transmission' | 'wheelbase' | 'color';

/**
 * Command patterns and their corresponding actions
 * Each command contains keywords to match and the action to perform
 */
export const COMMAND_MAP: Array<{
  patterns: string[];
  action: CommandAction;
}> = [
  // Cab Type commands
  {
    patterns: ['cab day', 'day cab'],
    action: {
      field: 'cabType',
      value: 'day-cab',
      displayValue: 'Day Cab'
    }
  },
  {
    patterns: ['cab mid roof', 'mid roof', 'sleeper mid'],
    action: {
      field: 'cabType',
      value: 'sleeper-mid',
      displayValue: 'Sleeper (Mid-Roof)'
    }
  },
  {
    patterns: ['cab high roof', 'high roof', 'sleeper high'],
    action: {
      field: 'cabType',
      value: 'sleeper-high',
      displayValue: 'Sleeper (High-Roof)'
    }
  },

  // Axle Configuration commands
  {
    patterns: ['axle four two', 'four by two', '4x2', 'axle 4 2'],
    action: {
      field: 'axleConfig',
      value: '4x2',
      displayValue: '4×2'
    }
  },
  {
    patterns: ['axle six two', 'six by two', '6x2', 'axle 6 2'],
    action: {
      field: 'axleConfig',
      value: '6x2',
      displayValue: '6×2'
    }
  },
  {
    patterns: ['axle six four', 'six by four', '6x4', 'axle 6 4'],
    action: {
      field: 'axleConfig',
      value: '6x4',
      displayValue: '6×4'
    }
  },
  {
    patterns: ['axle eight four', 'eight by four', '8x4', 'axle 8 4'],
    action: {
      field: 'axleConfig',
      value: '8x4',
      displayValue: '8×4'
    }
  },

  // Engine Power commands
  {
    patterns: ['engine three twenty', 'engine 320', '320 horsepower', '320 hp'],
    action: {
      field: 'enginePower',
      value: '320',
      displayValue: '320 HP'
    }
  },
  {
    patterns: ['engine three eighty', 'engine 380', '380 horsepower', '380 hp'],
    action: {
      field: 'enginePower',
      value: '380',
      displayValue: '380 HP'
    }
  },
  {
    patterns: ['engine four twenty', 'engine 420', '420 horsepower', '420 hp'],
    action: {
      field: 'enginePower',
      value: '420',
      displayValue: '420 HP'
    }
  },
  {
    patterns: ['engine five hundred', 'engine 500', '500 horsepower', '500 hp'],
    action: {
      field: 'enginePower',
      value: '500',
      displayValue: '500 HP'
    }
  },

  // Transmission commands
  {
    patterns: ['transmission manual', 'manual transmission', 'manual twelve'],
    action: {
      field: 'transmission',
      value: 'manual-12',
      displayValue: 'Manual (12-speed)'
    }
  },
  {
    patterns: ['transmission amt', 'amt transmission', 'automated manual'],
    action: {
      field: 'transmission',
      value: 'amt-12',
      displayValue: 'AMT (12-speed)'
    }
  },
  {
    patterns: ['transmission automatic', 'automatic transmission', 'allison'],
    action: {
      field: 'transmission',
      value: 'auto-allison',
      displayValue: 'Automatic (Allison)'
    }
  },

  // Wheelbase commands
  {
    patterns: ['wheelbase three point two', 'wheelbase 3.2', 'three point two meters'],
    action: {
      field: 'wheelbase',
      value: '3.2',
      displayValue: '3.2 m'
    }
  },
  {
    patterns: ['wheelbase three point six', 'wheelbase 3.6', 'three point six meters'],
    action: {
      field: 'wheelbase',
      value: '3.6',
      displayValue: '3.6 m'
    }
  },
  {
    patterns: ['wheelbase three point nine', 'wheelbase 3.9', 'three point nine meters'],
    action: {
      field: 'wheelbase',
      value: '3.9',
      displayValue: '3.9 m'
    }
  },
  {
    patterns: ['wheelbase four point two', 'wheelbase 4.2', 'four point two meters'],
    action: {
      field: 'wheelbase',
      value: '4.2',
      displayValue: '4.2 m'
    }
  },

  // Color commands
  {
    patterns: ['color white', 'arctic white', 'white color'],
    action: {
      field: 'color',
      value: 'arctic-white',
      displayValue: 'Arctic White'
    }
  },
  {
    patterns: ['color gray', 'graphite gray', 'gray color', 'colour grey'],
    action: {
      field: 'color',
      value: 'graphite-gray',
      displayValue: 'Graphite Gray'
    }
  },
  {
    patterns: ['color red', 'fire red', 'red color'],
    action: {
      field: 'color',
      value: 'fire-red',
      displayValue: 'Fire Red'
    }
  },
  {
    patterns: ['color blue', 'deep blue', 'blue color'],
    action: {
      field: 'color',
      value: 'deep-blue',
      displayValue: 'Deep Blue'
    }
  },
];

/**
 * Match spoken text against command patterns
 * Uses simple keyword matching (case-insensitive)
 * 
 * @param spokenText The recognized text from speech engine
 * @returns The matching command action, or null if no match
 */
export function matchCommand(spokenText: string): CommandAction | null {
  const normalizedText = spokenText.toLowerCase().trim();

  for (const command of COMMAND_MAP) {
    for (const pattern of command.patterns) {
      // Simple includes check - can be enhanced with fuzzy matching if needed
      if (normalizedText.includes(pattern.toLowerCase())) {
        return command.action;
      }
    }
  }

  return null;
}

/**
 * Get all available commands grouped by field
 * Useful for displaying help or command list
 */
export function getCommandsByField(): Record<TruckConfigField, string[]> {
  const commandsByField: Record<TruckConfigField, string[]> = {
    cabType: [],
    axleConfig: [],
    enginePower: [],
    transmission: [],
    wheelbase: [],
    color: []
  };

  for (const command of COMMAND_MAP) {
    const primaryPattern = command.patterns[0];
    if (!commandsByField[command.action.field].includes(primaryPattern)) {
      commandsByField[command.action.field].push(primaryPattern);
    }
  }

  return commandsByField;
}


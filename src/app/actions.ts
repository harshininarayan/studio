'use server';

import {
  identifyKeyTrendDrivers,
  IdentifyKeyTrendDriversInput,
  IdentifyKeyTrendDriversOutput,
} from '@/ai/flows/identify-key-trend-drivers';

import {
  getSideEffectInformation,
  GetSideEffectInformationInput,
  GetSideEffectInformationOutput,
} from '@/ai/flows/get-side-effect-information';

export async function handleIdentifyKeyTrendDrivers(
  input: IdentifyKeyTrendDriversInput
): Promise<{ data?: IdentifyKeyTrendDriversOutput; error?: string }> {
  try {
    const output = await identifyKeyTrendDrivers(input);
    return { data: output };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unknown error occurred.' };
  }
}


export async function handleGetSideEffectInformation(
  input: GetSideEffectInformationInput
): Promise<{ data?: GetSideEffectInformationOutput; error?: string }> {
  try {
    const output = await getSideEffectInformation(input);
    return { data: output };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unknown error occurred.' };
  }
}

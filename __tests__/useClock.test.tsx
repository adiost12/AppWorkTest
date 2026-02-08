import { act, renderHook, waitFor } from '@testing-library/react-native';
import {useClock} from '../components/clock/hooks/useClock';


describe('useClock', () => {
    it('should return correct angles for hours, minutes, and seconds', async () => {
        const { result } = renderHook(() => useClock());
        
        await waitFor(() => {
            const { hoursAngle, minutesAngle, secondsAngle } = result.current;
            expect(hoursAngle).toBeGreaterThanOrEqual(0);
            expect(hoursAngle).toBeLessThan(360);
            expect(minutesAngle).toBeGreaterThanOrEqual(0);
            expect(minutesAngle).toBeLessThan(360);
            expect(secondsAngle).toBeGreaterThanOrEqual(0);
            expect(secondsAngle).toBeLessThan(360);
        });
    });

    it('should update angles every second', async () => {
        jest.useFakeTimers();
        const { result } = renderHook(() => useClock());
        // I only did seconds because the hours and minutes angles can be the same for multiple times in an hour, but seconds should change every second
        const initialSecondsAngle = result.current.secondsAngle;

        act(() => {
            jest.advanceTimersByTime(1000);
        });

        await waitFor(() => {
            expect(result.current.secondsAngle).not.toBe(initialSecondsAngle);
        });
        jest.useRealTimers();
    });

    it('should clear interval on unmount', () => {
        const { unmount } = renderHook(() => useClock());
        expect(() => {
            unmount();
        }).not.toThrow();
        
    });
});
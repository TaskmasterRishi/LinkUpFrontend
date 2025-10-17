import { StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { BackButtonProps } from '@/types'
import { colors } from '@/constants/theme'
import { useRouter } from 'expo-router'
import { verticalScale } from '@/utils/styling'
import Ionicons from '@expo/vector-icons/Ionicons';

const BackButton = ({
    style,
    iconSize = 26,
    color = colors.white,
}: BackButtonProps) => {
    const router = useRouter();
    return (
        <TouchableOpacity onPress={() => router.back()} style={[styles.button, style]}>
            <Ionicons name="chevron-back" size={verticalScale(iconSize)} color={color} />
        </TouchableOpacity>
    )
}

export default BackButton

const styles = StyleSheet.create({
    button: {
        // Add desired styles or leave empty if none
    },
})